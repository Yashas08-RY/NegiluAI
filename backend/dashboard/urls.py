from rest_framework.routers import DefaultRouter
from .views import FarmerDashboardViewSet, ConsumerDashboardViewSet, AdminDashboardViewSet
from django.urls import path
from .ml_views import MLCropPredictionsView, MLMarketForecastView

router = DefaultRouter()
router.register("farmer", FarmerDashboardViewSet, basename="farmer-dashboard")
router.register("consumer", ConsumerDashboardViewSet, basename="consumer-dashboard")
router.register("admin", AdminDashboardViewSet, basename="admin-dashboard")

urlpatterns = [
    *router.urls,
    path(
        "ml/crops/predictions/",
        MLCropPredictionsView.as_view(),
        name="ml-crop-predictions",
    ),
    path(
        "ml/insights/forecast/",
        MLMarketForecastView.as_view(),
        name="ml-market-forecast",
    ),
]

