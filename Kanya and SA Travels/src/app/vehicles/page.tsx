import type { Metadata } from "next";
import { FleetClient } from "@/components/FleetClient";

export const metadata: Metadata = {
  title: "Kanyakumari Taxi, Tempo Traveller & Bus Rental | Fare Estimator",
  description:
    "Rent clean AC sedans, SUVs, Innova Crysta, 14-seater Tempo Travellers, and luxury mini buses in Kanyakumari. Use our instant outstation & local fare estimator.",
  keywords: [
    "Kanyakumari taxi",
    "Kanyakumari cab tariff",
    "Tempo Traveller rental Kanyakumari",
    "Innova Crysta Kanyakumari",
  ],
};

export default function VehiclesPage() {
  return <FleetClient />;
}
