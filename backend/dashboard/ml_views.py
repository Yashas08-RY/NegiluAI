import logging

from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .ml_client import (
    fetch_ml_crop_predictions,
    forecast_market_insights,
)

logger = logging.getLogger(__name__)


class MLCropPredictionsView(APIView):
    """Return crop price predictions from the internal ML service."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        predictions = fetch_ml_crop_predictions()

        if predictions is None:
            return Response(
                {"detail": "ML prediction service is unavailable."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        return Response({
            "count": len(predictions),
            "results": predictions,
        })


class MLMarketForecastView(APIView):
    """Return ML-generated price and demand forecasts."""

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        payload = request.data

        if not isinstance(payload, dict):
            return Response(
                {"detail": "A JSON object is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        result = forecast_market_insights(payload)

        if result is None:
            return Response(
                {"detail": "Market forecast is currently unavailable."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        return Response(result)