import { redirect } from "next/navigation";

export default function DashboardRoot() {
  redirect("/dashboard/delivery");
  return null;
} 