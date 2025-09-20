from django.db import models
from django.conf import settings


class Facility(models.Model):
    FACILITY_TYPES = [
        ('hospital', 'Hospital'),
        ('clinic', 'Clinic'),
        ('polyclinic', 'Polyclinic'),
        ('pharmacy', 'Pharmacy'),
        ('practitioner', 'Traditional Practitioner'),
    ]
    
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=200)
    facility_type = models.CharField(max_length=20, choices=FACILITY_TYPES)
    address = models.TextField()
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    phone = models.CharField(max_length=20, blank=True, null=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, blank=True, null=True)
    open_now = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.facility_type})"


class Hospital(models.Model):
    DEPARTMENTS = [
        ('emergency', 'Emergency Department (ED)'),
        ('surgical', 'Surgical Services'),
        ('internal_medicine', 'Internal Medicine'),
        ('pediatrics', 'Pediatrics'),
        ('obgyn', 'Obstetrics & Gynecology (OB/GYN)'),
        ('radiology', 'Radiology (Imaging)'),
        ('laboratory', 'Laboratory (Pathology)'),
        ('icu', 'Intensive Care Units (ICU)'),
        ('physical_therapy', 'Physical Therapy & Rehabilitation'),
    ]
    
    facility = models.OneToOneField(Facility, on_delete=models.CASCADE, primary_key=True)
    departments = models.JSONField(default=list)  # List of department codes
    
    def __str__(self):
        return f"Hospital: {self.facility.name}"


class RoomAvailability(models.Model):
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='room_availability')
    department = models.CharField(max_length=50)
    available_rooms = models.IntegerField(default=0)
    total_rooms = models.IntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['hospital', 'department']

    def __str__(self):
        return f"{self.hospital.facility.name} - {self.department}: {self.available_rooms}/{self.total_rooms}"


class Clinic(models.Model):
    facility = models.OneToOneField(Facility, on_delete=models.CASCADE, primary_key=True)
    specialties = models.JSONField(default=list)  # List of medical specialties
    
    def __str__(self):
        return f"Clinic: {self.facility.name}"


class Pharmacy(models.Model):
    facility = models.OneToOneField(Facility, on_delete=models.CASCADE, primary_key=True)
    supports_chat = models.BooleanField(default=True)
    
    def __str__(self):
        return f"Pharmacy: {self.facility.name}"


class Drug(models.Model):
    id = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=200)
    generic_name = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    otc = models.BooleanField(default=False)  # Over-the-counter
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class PharmacyDrug(models.Model):
    pharmacy = models.ForeignKey(Pharmacy, on_delete=models.CASCADE, related_name='drugs')
    drug = models.ForeignKey(Drug, on_delete=models.CASCADE)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='XAF')
    in_stock = models.BooleanField(default=True)
    stock_quantity = models.IntegerField(default=0)
    last_updated = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['pharmacy', 'drug']

    def __str__(self):
        return f"{self.pharmacy.facility.name} - {self.drug.name}: {self.price} {self.currency}"


class Practitioner(models.Model):
    facility = models.OneToOneField(Facility, on_delete=models.CASCADE, primary_key=True)
    specialty = models.CharField(max_length=100, blank=True)
    years_experience = models.IntegerField(blank=True, null=True)
    
    def __str__(self):
        return f"Practitioner: {self.facility.name}"


class VisitRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    facility = models.ForeignKey(Facility, on_delete=models.CASCADE)
    requested_date = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Visit Request: {self.user.username} -> {self.facility.name}"


class ChatMessage(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    pharmacy = models.ForeignKey(Pharmacy, on_delete=models.CASCADE)
    message = models.TextField()
    is_from_user = models.BooleanField(default=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['timestamp']

    def __str__(self):
        sender = "User" if self.is_from_user else "Pharmacy"
        return f"{sender}: {self.message[:50]}..."
