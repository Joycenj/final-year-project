
import { useAuth } from "../auth";
import MapPage from "./Map";
import { Section } from "../components/RoleCards";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) return <div className="container py-6 text-sm text-muted-foreground">Loading...</div>;
  if (!user) return <div className="container py-6 text-sm text-muted-foreground">Please log in to see your dashboard.</div>;

  if (user.role === "client") {
    return (
      <div className="container my-6 grid gap-4">
        <Section title="Nearby Healthcare Facilities (for you)">
          {/* Embed the existing Map page right inside client dashboard */}
          <MapPage />
        </Section>
      </div>
    );
  }

  if (user.role === "pharmacy_staff") {
    return (
      <div className="container my-6 grid gap-4">
        <Section title="Prescription Queue">Coming soon: review & approve prescriptions.</Section>
        <Section title="Inventory">Coming soon: manage drug stock & prices.</Section>
      </div>
    );
  }

  if (user.role === "hospital_staff" || user.role === "clinic_staff") {
    return (
      <div className="container my-6 grid gap-4">
        <Section title="Departments & Rooms">Coming soon: manage departments and room availability.</Section>
      </div>
    );
  }

  if (user.role === "delivery") {
    return (
      <div className="container my-6 grid gap-4">
        <Section title="My Deliveries">Coming soon: list of assigned deliveries with OTP confirmation.</Section>
      </div>
    );
  }

  if (user.role === "admin") {
    return (
      <div className="container my-6 grid gap-4">
        <Section title="Admin Panel">Coming soon: user management & analytics.</Section>
      </div>
    );
  }

  return <div className="container py-6">Welcome, {user.username}.</div>;
}
