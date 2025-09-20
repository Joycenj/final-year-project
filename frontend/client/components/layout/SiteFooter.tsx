import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">MediLocate</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Geolocate hospitals, clinics, pharmacies and practitioners. Compare prices, request visits, and connect with care providers.
          </p>
        </div>
        <nav className="grid gap-2 text-sm">
          <Link className="hover:underline" to="/map">Map</Link>
          <Link className="hover:underline" to="/">Home</Link>
        </nav>
        <div className="text-sm text-muted-foreground md:text-right">
          <p>
            Built for patients, admins, and staff. Django backend integration ready.
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-muted-foreground flex items-center justify-between">
          <p>© {new Date().getFullYear()} MediLocate</p>
          <p>
            <Link className="hover:underline" to="/">Privacy</Link> · <Link className="hover:underline" to="/">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
