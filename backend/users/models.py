from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    USER_ROLES = [
        ('client', 'Client'),
        ('admin', 'Admin'),
        ('hospital_staff', 'Hospital Staff'),
        ('clinic_staff', 'Clinic Staff'),
        ('pharmacy_staff', 'Pharmacy Staff'),
        ('delivery', 'Delivery'),  # <-- ADD THIS
    ]
    role = models.CharField(max_length=20, choices=USER_ROLES, default='client')
    phone = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
