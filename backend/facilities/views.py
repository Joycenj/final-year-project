from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import (
    Facility, Hospital, Clinic, Pharmacy, Practitioner,
    Drug, PharmacyDrug, VisitRequest, ChatMessage
)
from .serializers import (
    FacilitySerializer, HospitalSerializer, ClinicSerializer,
    PharmacySerializer, PractitionerSerializer, DrugSerializer,
    PharmacyDrugSerializer, VisitRequestSerializer, ChatMessageSerializer
)


class FacilityViewSet(viewsets.ModelViewSet):
    queryset = Facility.objects.all()
    serializer_class = FacilitySerializer
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        """Search facilities by location, type, and other filters"""
        facility_type = request.query_params.get('type')
        lat = request.query_params.get('lat')
        lng = request.query_params.get('lng')
        radius = request.query_params.get('radius', 10)  # km
        open_now = request.query_params.get('open_now')
        
        queryset = self.get_queryset()
        
        if facility_type:
            queryset = queryset.filter(facility_type=facility_type)
        
        if open_now:
            queryset = queryset.filter(open_now=True)
        
        # TODO: Implement geospatial search with lat/lng/radius
        # For now, return all matching facilities
        
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


class HospitalViewSet(viewsets.ModelViewSet):
    queryset = Hospital.objects.select_related('facility').prefetch_related('room_availability')
    serializer_class = HospitalSerializer


class ClinicViewSet(viewsets.ModelViewSet):
    queryset = Clinic.objects.select_related('facility')
    serializer_class = ClinicSerializer


class PharmacyViewSet(viewsets.ModelViewSet):
    queryset = Pharmacy.objects.select_related('facility').prefetch_related('drugs__drug')
    serializer_class = PharmacySerializer
    
    @action(detail=True, methods=['get'])
    def drugs(self, request, pk=None):
        """Get all drugs available at this pharmacy"""
        pharmacy = self.get_object()
        drugs = PharmacyDrug.objects.filter(pharmacy=pharmacy, in_stock=True)
        serializer = PharmacyDrugSerializer(drugs, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def chat(self, request, pk=None):
        """Send a chat message to pharmacy"""
        pharmacy = self.get_object()
        message_text = request.data.get('message')
        
        if not message_text:
            return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Create user message
        message = ChatMessage.objects.create(
            user=request.user,
            pharmacy=pharmacy,
            message=message_text,
            is_from_user=True
        )
        
        # Auto-reply (in production, this would be handled by staff)
        auto_reply = ChatMessage.objects.create(
            user=request.user,
            pharmacy=pharmacy,
            message="Thank you for your message. Our pharmacist will respond shortly.",
            is_from_user=False
        )
        
        serializer = ChatMessageSerializer([message, auto_reply], many=True)
        return Response(serializer.data)


class PractitionerViewSet(viewsets.ModelViewSet):
    queryset = Practitioner.objects.select_related('facility')
    serializer_class = PractitionerSerializer


class DrugViewSet(viewsets.ModelViewSet):
    queryset = Drug.objects.all()
    serializer_class = DrugSerializer
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        """Search drugs by name"""
        query = request.query_params.get('q', '')
        otc_only = request.query_params.get('otc_only', False)
        
        queryset = self.get_queryset()
        
        if query:
            queryset = queryset.filter(
                Q(name__icontains=query) | Q(generic_name__icontains=query)
            )
        
        if otc_only:
            queryset = queryset.filter(otc=True)
        
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


class VisitRequestViewSet(viewsets.ModelViewSet):
    serializer_class = VisitRequestSerializer
    
    def get_queryset(self):
        return VisitRequest.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# Demo endpoint for compatibility with existing frontend
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def demo_view(request):
    """Demo endpoint for testing frontend-backend connection"""
    return Response({
        'message': 'Hello from Django server',
        'status': 'success'
    })
