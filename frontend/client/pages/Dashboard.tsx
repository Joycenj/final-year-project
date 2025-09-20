import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../auth";
import { Section } from "components/RoleCards";

const MapView = dynamic(()=>import("../components/map/MapView"), { ssr:false });

export default function dashboard(){
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(()=>{ if (!loading && !user) router.replace("/login"); }, [loading, user, router]);
  if (loading || !user) return <div className="container note">Loading...</div>;

  return (
    <div className="container grid gap">
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h1 className="title">Dashboard</h1>
        <div className="grid gap" style={{gridAutoFlow:"column"}}>
          <Link href="/Map"><button>Open Map</button></Link>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {user.role === "client" && (
        <Section title="Nearby Healthcare Facilities (for you)">
          <MapView/>
        </Section>
      )}

      {user.role === "pharmacy_staff" && (
        <Section title="Prescription Queue">Coming soon: review & approve prescriptions.</Section>
      )}
      {user.role === "hospital_staff" || user.role === "clinic_staff" ? (
        <Section title="Departments & Rooms">Coming soon: manage departments and room availability.</Section>
      ) : null}
      {user.role === "delivery" && (
        <Section title="My Deliveries">Coming soon: assigned deliveries & OTP confirmation.</Section>
      )}
      {user.role === "admin" && (
        <Section title="Admin Panel">Coming soon: user management & analytics.</Section>
      )}
    </div>
  );
}
