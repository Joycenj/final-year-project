import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserRole } from "@shared/api";

const roles: UserRole[] = [
  "client",
  "admin",
  "hospital_staff",
  "clinic_staff",
  "pharmacy_staff",
];

const demoUsers: { email: string; password: string; role: UserRole }[] = [
  { email: "client@demo.cm", password: "client123", role: "client" },
  { email: "admin@demo.cm", password: "admin123", role: "admin" },
  { email: "hospital@demo.cm", password: "hospital123", role: "hospital_staff" },
  { email: "clinic@demo.cm", password: "clinic123", role: "clinic_staff" },
  { email: "pharmacy@demo.cm", password: "pharmacy123", role: "pharmacy_staff" },
];

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole | undefined>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = demoUsers.find(
      (u) => u.email === email && u.password === password && (!role || u.role === role),
    );
    if (!user) {
      alert("Invalid credentials");
      return;
    }
    navigate(`/dashboard/${user.role}`);
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Select your role to access the appropriate dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium" htmlFor="email">Email</label>
                <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"/>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium" htmlFor="password">Password</label>
                <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"/>
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Role</label>
                <Select onValueChange={(v) => setRole(v as UserRole)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((r) => (
                      <SelectItem key={r} value={r}>{labelForRole(r)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit">Sign in</Button>
            </form>
            <p className="mt-4 text-xs text-muted-foreground">
              Demo users available. For real MySQL auth, provide DB credentials to integrate server-side.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function labelForRole(r: UserRole): string {
  switch (r) {
    case "client":
      return "Client";
    case "admin":
      return "Admin";
    case "hospital_staff":
      return "Hospital Staff";
    case "clinic_staff":
      return "Clinic Staff";
    case "pharmacy_staff":
      return "Pharmacy Staff";
  }
}
