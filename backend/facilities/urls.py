from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    FacilityViewSet, HospitalViewSet, ClinicViewSet, PharmacyViewSet,
    PractitionerViewSet, DrugViewSet, VisitRequestViewSet, demo_view
)

# Use no trailing slash so it matches the frontend calls like /api/facilities/nearby
router = DefaultRouter(trailing_slash=False)
router.register(r'facilities', FacilityViewSet, basename='facility')
router.register(r'hospitals', HospitalViewSet, basename='hospital')
router.register(r'clinics', ClinicViewSet, basename='clinic')
router.register(r'pharmacies', PharmacyViewSet, basename='pharmacy')
router.register(r'practitioners', PractitionerViewSet, basename='practitioner')
router.register(r'drugs', DrugViewSet, basename='drug')
router.register(r'visit-requests', VisitRequestViewSet, basename='visitrequest')

urlpatterns = [
    path('', include(router.urls)),
    path('demo', demo_view),  # GET /api/demo
]
