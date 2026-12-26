import type { Metadata } from "next";
import AppointmentPage from "@/sections/appointment/AppointmentPage";

export const metadata: Metadata = {
  title: "Book an Appointment | VELORA",
  description:
    "Explore personalized bridal, Western and bespoke couture consultations at VELORA.",
};

export default function Page() {
  return <AppointmentPage />;
}