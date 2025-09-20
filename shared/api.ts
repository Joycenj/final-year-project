/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export type FacilityType = "hospital" | "clinic" | "polyclinic" | "pharmacy" | "practitioner";

export interface GeoPoint { lat: number; lng: number }

export interface FacilityBase {
  id: string;
  name: string;
  type: FacilityType;
  address: string;
  location: GeoPoint;
  phone?: string;
  rating?: number;
  openNow?: boolean;
}

export interface PharmacyDrug {
  id: string;
  name: string;
  price: number;
  otc: boolean; // true if doesn't need prescription
  currency: string;
}

export interface Pharmacy extends FacilityBase {
  type: "pharmacy";
  supportsChat?: boolean;
  drugs?: PharmacyDrug[];
}

export type HospitalDepartment =
  | "Emergency Department (ED)"
  | "Surgical Services"
  | "Internal Medicine"
  | "Pediatrics"
  | "Obstetrics & Gynecology (OB/GYN)"
  | "Radiology (Imaging)"
  | "Laboratory (Pathology)"
  | "Intensive Care Units (ICU)"
  | "Physical Therapy & Rehabilitation";

export interface RoomAvailability { department: string; availableRooms: number }

export interface Hospital extends FacilityBase {
  type: "hospital";
  departments: HospitalDepartment[];
  availability?: RoomAvailability[];
}

export interface Clinic extends FacilityBase {
  type: "clinic" | "polyclinic";
  specialties?: string[];
}

export interface Practitioner extends FacilityBase {
  type: "practitioner";
  specialty?: string;
}

export type AnyFacility = Pharmacy | Hospital | Clinic | Practitioner;

export type UserRole = "client" | "admin" | "hospital_staff" | "clinic_staff" | "pharmacy_staff";
