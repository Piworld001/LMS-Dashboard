from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, StudentViewSet

router = DefaultRouter()
router.register("students", StudentViewSet)
router.register("courses", CourseViewSet)

urlpatterns = router.urls