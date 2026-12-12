import type { Metadata } from "next";
import AccountView from "@/components/AccountView";

export const metadata: Metadata = {
  title: "Mi cuenta",
  robots: { index: false },
};

export default function CuentaPage() {
  return (
    <main className="flex-1 bg-gray-50">
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-12">
        <h1 className="text-2xl md:text-4xl font-extrabold text-navy-900 mb-5">
          Mi cuenta
        </h1>
        <AccountView />
      </section>
    </main>
  );
}
