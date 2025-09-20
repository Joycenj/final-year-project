from rest_framework import serializers
from .models import (
    Facility, Hospital, Clinic, Pharmacy, Practitioner, 
    Drug, PharmacyDrug, RoomAvailability, VisitRequest, ChatMessage
)


class FacilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Facility
        fields = '__all__'


class RoomAvailabilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomAvailability
        fields = '__all__'


class HospitalSerializer(serializers.ModelSerializer):
    facility = FacilitySerializer(read_only=True)
    room_availability = RoomAvailabilitySerializer(many=True, read_only=True)
    
    class Meta:
        model = Hospital
        fields = '__all__'


class ClinicSerializer(serializers.ModelSerializer):
    facility = FacilitySerializer(read_only=True)
    
    class Meta:
        model = Clinic
        fields = '__all__'


class DrugSerializer(serializers.ModelSerializer):
    class Meta:
        model = Drug
        fields = '__all__'


class PharmacyDrugSerializer(serializers.ModelSerializer):
    drug = DrugSerializer(read_only=True)
    
    class Meta:
        model = PharmacyDrug
        fields = '__all__'


class PharmacySerializer(serializers.ModelSerializer):
    facility = FacilitySerializer(read_only=True)
    drugs = PharmacyDrugSerializer(many=True, read_only=True)
    
    class Meta:
        model = Pharmacy
        fields = '__all__'


class PractitionerSerializer(serializers.ModelSerializer):
    facility = FacilitySerializer(read_only=True)
    
    class Meta:
        model = Practitioner
        fields = '__all__'


class VisitRequestSerializer(serializers.ModelSerializer):
    facility = FacilitySerializer(read_only=True)
    
    class Meta:
        model = VisitRequest
        fields = '__all__'


class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = '__all__'
