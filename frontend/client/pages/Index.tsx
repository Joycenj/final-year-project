import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatXAF } from "@/lib/utils";
import { DemoResponse } from "@shared/api";
import {
  MapPin,
  Building2,
  Hospital,
  Pill,
  Stethoscope,
  MessageCircle,
  ClipboardList,
  ArrowRight,
  BedDouble,
} from "lucide-react";

export default function Index() {
  const [exampleFromServer, setExampleFromServer] = useState("");

  useEffect(() => {
    fetchDemo();
  }, []);

  const fetchDemo = async () => {
    try {
      const response = await fetch("/api/demo");
      const data = (await response.json()) as DemoResponse;
      setExampleFromServer(data.message);
    } catch (error) {
      // ignore demo error for prod UI
    }
  };

  return (
    <div>
      <Hero />
      <Features />
      <PharmacySection />
      <HospitalSection />
      <ClinicsSection />
      <RolesSection />
      <Cta />
      <div className="sr-only">{exampleFromServer}</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/30 to-secondary" />
      <div className="container relative py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl/tight md:text-5xl/tight font-extrabold">
              Geolocate care near you — hospitals, clinics, pharmacies, and practitioners
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Compare pharmacy prices and order OTC drugs, explore hospital departments and room availability, request visits and follow-ups.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <div className="sm:col-span-1">
                <Input placeholder="Search location (city, address)" aria-label="Location" />
              </div>
              <div className="sm:col-span-1">
                <Select>
                  <SelectTrigger aria-label="Category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pharmacy">Pharmacies</SelectItem>
                    <SelectItem value="hospital">Hospitals</SelectItem>
                    <SelectItem value="clinic">Clinics</SelectItem>
                    <SelectItem value="practitioner">Traditional practitioners</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button asChild className="h-10">
                <Link to="/map">
                  <MapPin className="mr-2" /> Search on Map
                </Link>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Pill className="h-4 w-4"/> OTC ordering</span>
              <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/> Chat with pharmacists</span>
              <span className="inline-flex items-center gap-2"><ClipboardList className="h-4 w-4"/> Visit requests & follow-ups</span>
            </div>
          </div>
          <div className="relative rounded-xl border bg-card p-4 md:p-6 shadow-lg">
            <div className="aspect-[4/3] w-full rounded-lg bg-gradient-to-br from-primary/10 to-accent/30 grid place-items-center">
              <div className="text-center">
                <MapPin className="mx-auto h-12 w-12 text-primary" />
                <p className="mt-2 text-sm text-muted-foreground">Interactive map preview</p>
                <Button asChild variant="secondary" className="mt-4">
                  <Link to="/map">Open Map</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: Pill, title: "Pharmacies", desc: "View prices, order OTC, and chat." },
    { icon: Hospital, title: "Hospitals", desc: "Departments, rooms, and visits." },
    { icon: Building2, title: "Clinics", desc: "Polyclinics vs simple clinics." },
    { icon: Stethoscope, title: "Practitioners", desc: "Traditional care providers." },
  ];
  return (
    <section className="container py-12 md:py-16">
      <div className="grid gap-6 md:grid-cols-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <Card key={title} className="hover:shadow-md transition">
            <CardHeader>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon />
              </div>
              <CardTitle className="mt-2 text-xl">{title}</CardTitle>
              <CardDescription>{desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}

function PharmacySection() {
  const drugs = [
    { name: "Paracetamol 500mg", price: 600, otc: true },
    { name: "Ibuprofen 200mg", price: 900, otc: true },
    { name: "Amoxicillin 500mg", price: 2500, otc: false },
  ];
  return (
    <section className="bg-secondary/50 border-y">
      <div className="container py-12 md:py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Pharmacy prices & ordering</h2>
          <Button asChild variant="ghost">
            <Link to="/map">Find pharmacies <ArrowRight className="ml-2 h-4 w-4"/></Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {drugs.map((d) => (
            <Card key={d.name}>
              <CardHeader>
                <CardTitle className="text-lg">{d.name}</CardTitle>
                <CardDescription>
                  {d.otc ? (
                    <Badge>OTC</Badge>
                  ) : (
                    <Badge variant="secondary">Prescription</Badge>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div className="text-2xl font-bold">{formatXAF(d.price)}</div>
                <div className="flex gap-2">
                  {d.otc && (
                    <Button size="sm" asChild>
                      <Link to="/login">Order</Link>
                    </Button>
                  )}
                  <Button size="sm" variant="secondary" asChild>
                    <Link to="/chat"><MessageCircle className="mr-2 h-4 w-4"/> Chat</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HospitalSection() {
  const departments = [
    "Emergency Department (ED)",
    "Surgical Services",
    "Internal Medicine",
    "Pediatrics",
    "Obstetrics & Gynecology (OB/GYN)",
    "Radiology (Imaging)",
    "Laboratory (Pathology)",
    "Intensive Care Units (ICU)",
    "Physical Therapy & Rehabilitation",
  ];
  const rooms = [
    { dept: "ED", available: 3 },
    { dept: "ICU", available: 1 },
    { dept: "Pediatrics", available: 5 },
  ];
  return (
    <section>
      <div className="container py-12 md:py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Hospitals: departments & rooms</h2>
          <Button asChild variant="ghost">
            <Link to="/map">Browse hospitals <ArrowRight className="ml-2 h-4 w-4"/></Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => (
            <div key={d} className="flex items-center gap-2 rounded-md border bg-card p-3">
              <Hospital className="h-4 w-4 text-primary" />
              <span className="text-sm">{d}</span>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-muted-foreground">Live availability (sample)</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {rooms.map((r) => (
              <Badge key={r.dept} variant="secondary" className="flex items-center gap-2">
                <BedDouble className="h-4 w-4"/> {r.dept}: {r.available} rooms
              </Badge>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <Button asChild>
              <Link to="/login">Request a visit</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to="/login">Schedule follow-up</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClinicsSection() {
  return (
    <section className="bg-secondary/50 border-y">
      <div className="container py-12 md:py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Clinics</h2>
          <Button asChild variant="ghost">
            <Link to="/map">Find clinics <ArrowRight className="ml-2 h-4 w-4"/></Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Polyclinics</CardTitle>
              <CardDescription>Multiple specialties under one roof for comprehensive care.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                <li>Shared diagnostics and labs</li>
                <li>Cross-specialty referrals</li>
                <li>Extended opening hours</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Simple clinics</CardTitle>
              <CardDescription>Focused care with a single specialty or practitioner.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                <li>Shorter wait times</li>
                <li>Neighborhood accessibility</li>
                <li>Direct practitioner contact</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function RolesSection() {
  const roles = [
    { title: "Client", desc: "Search, compare, order OTC, request visits, and follow-up." },
    { title: "Admin", desc: "Manage users, facilities, pricing, and system policies." },
    { title: "Hospital Staff", desc: "Update departments, rooms, schedules, and respond to requests." },
    { title: "Clinic/Pharmacy Staff", desc: "Manage services, stock, and chat with clients." },
  ];
  return (
    <section className="container py-12 md:py-16">
      <h2 className="text-2xl md:text-3xl font-bold">User roles</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {roles.map((r) => (
          <Card key={r.title}>
            <CardHeader>
              <CardTitle className="text-lg">{r.title}</CardTitle>
              <CardDescription>{r.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="relative overflow-hidden">
      <div className="container py-12 md:py-16">
        <div className="rounded-xl border bg-gradient-to-br from-primary to-primary/70 text-primary-foreground p-8 md:p-10 grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <h3 className="text-2xl font-bold">Ready to explore nearby care?</h3>
            <p className="text-primary-foreground/90 mt-2">Open the interactive map to find pharmacies, hospitals, clinics, and practitioners around you.</p>
          </div>
          <Button asChild size="lg" variant="secondary" className="justify-self-start md:justify-self-end">
            <Link to="/map">
              <MapPin className="mr-2"/> Open Map
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
