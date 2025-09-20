import FacilityMap from "@/components/map/FacilityMap";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPin, Clock, Star, MessageCircle } from "lucide-react";

export default function MapPage() {
  const results = [
    { name: "CityCare Pharmacy", type: "Pharmacy", rating: 4.6, distance: "0.8 km", open: true },
    { name: "Central Hospital", type: "Hospital", rating: 4.2, distance: "2.1 km", open: true },
    { name: "Greenfield Polyclinic", type: "Polyclinic", rating: 4.4, distance: "3.4 km", open: false },
  ];

  return (
    <div className="container py-6 md:py-8">
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <aside className="rounded-lg border bg-card p-4 md:p-6 h-fit">
          <h1 className="text-xl font-bold">Search nearby</h1>
          <div className="mt-4 grid gap-3">
            <Input placeholder="Location" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pharmacy">Pharmacies</SelectItem>
                <SelectItem value="hospital">Hospitals</SelectItem>
                <SelectItem value="clinic">Clinics</SelectItem>
                <SelectItem value="practitioner">Traditional practitioners</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Radius (km)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 km</SelectItem>
                <SelectItem value="5">5 km</SelectItem>
                <SelectItem value="10">10 km</SelectItem>
                <SelectItem value="25">25 km</SelectItem>
              </SelectContent>
            </Select>
            <Button className="w-full">Search</Button>
          </div>

          <div className="mt-6">
            <h2 className="text-sm font-semibold text-muted-foreground">Popular filters</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="secondary">Open now</Badge>
              <Badge variant="secondary">Emergency</Badge>
              <Badge variant="secondary">Has ICU</Badge>
              <Badge variant="secondary">OTC ordering</Badge>
            </div>
          </div>
        </aside>

        <div className="grid gap-4">
          <div className="rounded-lg border bg-card p-2 md:p-3">
            <div className="aspect-[16/9] w-full rounded-md bg-gradient-to-br from-primary/10 to-accent/30 grid place-items-center">
              <div className="text-center text-sm text-muted-foreground">
                <MapPin className="mx-auto mb-2 text-primary" />
                Map will render here when the Django API provides coordinates.
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {results.map((r) => (
              <Card key={r.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{r.name}</CardTitle>
                  <CardDescription>{r.type}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 text-yellow-500" /> {r.rating}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {r.open ? "Open" : "Closed"}</span>
                    <span>{r.distance}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" asChild>
                      <Link to="/login">Details</Link>
                    </Button>
                    {r.type === "Pharmacy" && (
                      <Button size="sm" asChild>
                        <Link to="/chat"><MessageCircle className="mr-2 h-4 w-4" /> Chat</Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
