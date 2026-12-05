import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin - Eurosian VIP Transfer",
};

export default function AdminRevampLayout() {
  redirect("/admin/dashboard");
}
