from datetime import timedelta
import os
from unittest.mock import Mock, patch
import unittest

from django.utils import timezone
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from users.models import User
from products.models import Product
from orders.models import Order, OrderItem, Payment
from dashboard.ml_client import forecast_market_insights


class ForecastClientTests(unittest.TestCase):
    @patch("dashboard.ml_client.requests.post")
    def test_validated_model_status_and_outputs_are_preserved(self, post):
        response = Mock()
        response.json.return_value = {
            "status": "available",
            "model": {"name": "validated_market_model", "version": "2", "trained": True},
            "price_outlook": [{"period": "Tomorrow", "expected_price": 45.5, "change_percent": 1.1, "unit": "kg"}],
            "demand_outlook": [{"period": "Next week", "expected_volume": 20, "change_percent": 3.0, "unit": "kg"}],
            "disclaimer": "Validated model forecast.",
        }
        response.raise_for_status.return_value = None
        post.return_value = response

        result = forecast_market_insights({"crop": "Ragi", "unit": "kg"})

        self.assertEqual(result["status"], "available")
        self.assertTrue(result["model"]["trained"])
        self.assertEqual(result["price_outlook"][0]["expected_price"], 45.5)
        self.assertEqual(result["demand_outlook"][0]["expected_volume"], 20)


@override_settings(ML_MARKET_DATA_ENABLED=True)
class FarmerMarketInsightsTests(APITestCase):
    def setUp(self):
        self.farmer = User.objects.create_user(username="insights-farmer", password="SafePass123!", role="farmer")
        # User creation signals provision the one-to-one profile automatically.
        profile = self.farmer.farmer_profile
        profile.district = "Mysuru"
        profile.state = "Karnataka"
        profile.save(update_fields=["district", "state"])
        self.client.force_authenticate(self.farmer)

    def test_insights_use_approved_listings_and_show_insufficient_history(self):
        Product.objects.create(
            farmer=self.farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="42.50", quantity=10, unit="kg", location="Mysuru", is_available=True,
            approval_status="approved",
        )
        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["crop"], "Ragi")
        self.assertEqual(response.data["current_price"], 42.5)
        self.assertEqual(response.data["forecast_status"], "insufficient_data")
        self.assertIsNone(response.data["expected_price"])
        self.assertEqual(response.data["historical_prices"], [])

    def test_no_approved_products_returns_empty_live_state(self):
        Product.objects.create(
            farmer=self.farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="42.50", quantity=10, unit="kg", location="Mysuru", is_available=True,
            approval_status="pending",
        )
        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsNone(response.data["crop"])
        self.assertEqual(response.data["market_comparisons"], [])

    def test_consumer_cannot_access_farmer_insights(self):
        consumer = User.objects.create_user(username="insights-consumer", password="SafePass123!", role="consumer")
        self.client.force_authenticate(consumer)
        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_legacy_manual_prediction_routes_are_removed(self):
        for path in ("/api/predictions/yield/", "/api/predictions/price/"):
            with self.subTest(path=path):
                response = self.client.post(path, {}, format="json")
                self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_paid_sales_populate_history_demand_and_market_comparison(self):
        listing = Product.objects.create(
            farmer=self.farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="42.50", quantity=10, unit="kg", location="Mysuru", is_available=True,
            approval_status="approved",
        )
        other_farmer = User.objects.create_user(username="other-farmer", password="SafePass123!", role="farmer")
        Product.objects.create(
            farmer=other_farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="50.50", quantity=10, unit="kg", location="Mandya", is_available=True,
            approval_status="approved",
        )
        buyer = User.objects.create_user(username="insights-buyer", password="SafePass123!", role="consumer")
        order = Order.objects.create(user=buyer, status="delivered", total_amount="85.00", delivery_address="Mysuru")
        Payment.objects.create(order=order, amount="85.00", status="paid")
        OrderItem.objects.create(
            order=order, product=listing, product_name="Ragi", unit_price="42.50",
            quantity=2, subtotal="85.00",
        )

        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["current_price"], 46.5)
        self.assertEqual(response.data["price_observation_count"], 2)
        self.assertEqual(len(response.data["historical_prices"]), 1)
        self.assertEqual(response.data["historical_prices"][0]["observations"], 1)
        self.assertEqual(response.data["demand_observed"]["current_volume"], 2)
        self.assertIn("Ragi", response.data["crop_recommendations"][0]["crop"])

    @patch("dashboard.ml_client.requests.post")
    def test_actual_weekly_sales_are_sent_to_ml_service_automatically(self, post):
        listing = Product.objects.create(
            farmer=self.farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="42.50", quantity=20, unit="kg", location="Mysuru", is_available=True,
            approval_status="approved",
        )
        buyer = User.objects.create_user(username="forecast-buyer", password="SafePass123!", role="consumer")
        now = timezone.now()
        for weeks_ago in range(6):
            order = Order.objects.create(
                user=buyer, status="delivered", total_amount="85.00", delivery_address="Mysuru",
            )
            Order.objects.filter(pk=order.pk).update(created_at=now - timedelta(weeks=weeks_ago))
            Payment.objects.create(order=order, amount="85.00", status="paid")
            OrderItem.objects.create(
                order=order, product=listing, product_name="Ragi", unit_price=str(40 + weeks_ago),
                quantity=2 + weeks_ago, subtotal=str((40 + weeks_ago) * (2 + weeks_ago)),
            )

        upstream = Mock()
        upstream.json.return_value = {
            "status": "baseline",
            "model": {"name": "weekly_linear_trend_baseline", "version": "1", "trained": False},
            "price_outlook": [{"period": "Tomorrow", "expected_price": 43.2, "change_percent": 1.6, "unit": "kg"}],
            "demand_outlook": [{"period": "Tomorrow", "expected_volume": 12, "change_percent": 4.5, "unit": "kg"}],
            "disclaimer": "Untrained trend baseline from paid sales.",
        }
        upstream.raise_for_status.return_value = None
        post.return_value = upstream

        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["forecast_status"], "baseline")
        self.assertEqual(response.data["expected_price"], 43.2)
        self.assertEqual(response.data["demand_outlook"][0]["expected_volume"], 12)
        self.assertTrue(post.called)
        self.assertEqual(post.call_args.kwargs["json"]["crop"], "Ragi")
        self.assertEqual(len(post.call_args.kwargs["json"]["weekly_prices"]), 12)


@unittest.skipUnless(
    os.environ.get("RUN_ML_INTEGRATION_TESTS") == "1",
    "Set RUN_ML_INTEGRATION_TESTS=1 when FastAPI is running on ML_SERVICE_URL.",
)
class MarketInsightsMLIntegrationTests(APITestCase):
    def test_database_series_flows_through_fastapi_and_returns_forecast(self):
        farmer = User.objects.create_user(username="ml-integration-farmer", password="SafePass123!", role="farmer")
        listing = Product.objects.create(
            farmer=farmer, name="Ragi", category="Grains", description="Ragi crop",
            price="45.00", quantity=20, unit="kg", location="Mysuru", is_available=True,
            approval_status="approved",
        )
        buyer = User.objects.create_user(username="ml-integration-buyer", password="SafePass123!", role="consumer")
        now = timezone.now()
        for weeks_ago in range(6):
            order = Order.objects.create(
                user=buyer, status="delivered", total_amount="100.00", delivery_address="Mysuru",
            )
            Order.objects.filter(pk=order.pk).update(created_at=now - timedelta(weeks=weeks_ago))
            Payment.objects.create(order=order, amount="100.00", status="paid")
            quantity = 2 + weeks_ago
            price = 35 + weeks_ago
            OrderItem.objects.create(
                order=order, product=listing, product_name="Ragi", unit_price=str(price),
                quantity=quantity, subtotal=str(price * quantity),
            )

        self.client.force_authenticate(farmer)
        response = self.client.get("/api/dashboard/farmer/market-insights/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["forecast_status"], "baseline")
        self.assertEqual(response.data["forecast_method"]["name"], "weekly_linear_trend_baseline")
        self.assertIsNotNone(response.data["expected_price"])
        self.assertTrue(response.data["demand_outlook"])


class CropRecommendationApiTests(APITestCase):
    def setUp(self):
        self.farmer = User.objects.create_user(username="crop-farmer", password="SafePass123!", role="farmer")
        self.consumer = User.objects.create_user(username="crop-consumer", password="SafePass123!", role="consumer")

    def test_farmer_receives_crop_recommendations_and_calendar(self):
        self.client.force_authenticate(self.farmer)
        response = self.client.get("/api/dashboard/farmer/crop-recommendations/?district=Kolar")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("location", response.data)
        self.assertEqual(response.data["selected_district"], "Kolar")
        self.assertIn("active_season", response.data)
        self.assertTrue(len(response.data["active_season"]["crops"]) > 0)
        self.assertIn("all_seasons_calendar", response.data)
        self.assertIn("available_districts", response.data)

    def test_consumer_is_forbidden_from_crop_recommendations(self):
        self.client.force_authenticate(self.consumer)
        response = self.client.get("/api/dashboard/farmer/crop-recommendations/?district=Kolar")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

