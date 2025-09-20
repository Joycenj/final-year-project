// frontend/client/components/RoleCards.tsx
import { ReactNode } from "react";

export function Section({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="rounded-2xl border p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
