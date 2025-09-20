from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'facilities', views.FacilityViewSet)
router.register(r'hospitals', views.HospitalViewSet)
router.register(r'clinics', views.ClinicViewSet)
router.register(r'pharmacies', views.PharmacyViewSet)
router.register(r'practitioners', views.PractitionerViewSet)
router.register(r'drugs', views.DrugViewSet)
router.register(r'visit-requests', views.VisitRequestViewSet, basename='visitrequest')

urlpatterns = [
    path('', include(router.urls)),
    path('demo/', views.demo_view, name='demo'),
]
