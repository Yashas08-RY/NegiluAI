from rest_framework.routers import DefaultRouter
from .views import FarmerDashboardViewSet, ConsumerDashboardViewSet, AdminDashboardViewSet

router = DefaultRouter()
router.register("farmer", FarmerDashboardViewSet, basename="farmer-dashboard")
router.register("consumer", ConsumerDashboardViewSet, basename="consumer-dashboard")
router.register("admin", AdminDashboardViewSet, basename="admin-dashboard")

urlpatterns = router.urls
