from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", TokenObtainPairView.as_view()),          # login
    path("api/token/refresh/", TokenRefreshView.as_view()),     # new access token
    path("api/", include("lms.urls")),
]