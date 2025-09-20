from django.contrib import admin
from .models import (
    Facility, Hospital, Clinic, Pharmacy, Practitioner,
    Drug, PharmacyDrug, RoomAvailability, VisitRequest, ChatMessage
)


@admin.register(Facility)
class FacilityAdmin(admin.ModelAdmin):
    list_display = ['name', 'facility_type', 'address', 'rating', 'open_now']
    list_filter = ['facility_type', 'open_now']
    search_fields = ['name', 'address']


@admin.register(Hospital)
class HospitalAdmin(admin.ModelAdmin):
    list_display = ['facility', 'get_departments_count']
    
    def get_departments_count(self, obj):
        return len(obj.departments) if obj.departments else 0
    get_departments_count.short_description = 'Departments Count'


@admin.register(RoomAvailability)
class RoomAvailabilityAdmin(admin.ModelAdmin):
    list_display = ['hospital', 'department', 'available_rooms', 'total_rooms', 'last_updated']
    list_filter = ['department']


@admin.register(Clinic)
class ClinicAdmin(admin.ModelAdmin):
    list_display = ['facility', 'get_specialties_count']
    
    def get_specialties_count(self, obj):
        return len(obj.specialties) if obj.specialties else 0
    get_specialties_count.short_description = 'Specialties Count'


@admin.register(Pharmacy)
class PharmacyAdmin(admin.ModelAdmin):
    list_display = ['facility', 'supports_chat']
    list_filter = ['supports_chat']


@admin.register(Drug)
class DrugAdmin(admin.ModelAdmin):
    list_display = ['name', 'generic_name', 'otc']
    list_filter = ['otc']
    search_fields = ['name', 'generic_name']


@admin.register(PharmacyDrug)
class PharmacyDrugAdmin(admin.ModelAdmin):
    list_display = ['pharmacy', 'drug', 'price', 'currency', 'in_stock', 'stock_quantity']
    list_filter = ['currency', 'in_stock']
    search_fields = ['drug__name', 'pharmacy__facility__name']


@admin.register(Practitioner)
class PractitionerAdmin(admin.ModelAdmin):
    list_display = ['facility', 'specialty', 'years_experience']
    list_filter = ['specialty']


@admin.register(VisitRequest)
class VisitRequestAdmin(admin.ModelAdmin):
    list_display = ['user', 'facility', 'requested_date', 'status', 'created_at']
    list_filter = ['status', 'facility__facility_type']
    search_fields = ['user__username', 'facility__name']


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ['user', 'pharmacy', 'is_from_user', 'timestamp', 'get_message_preview']
    list_filter = ['is_from_user', 'timestamp']
    search_fields = ['user__username', 'pharmacy__facility__name', 'message']
    
    def get_message_preview(self, obj):
        return obj.message[:50] + "..." if len(obj.message) > 50 else obj.message
    get_message_preview.short_description = 'Message Preview'
