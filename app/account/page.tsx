import type { Metadata } from "next";
import { AccountPageClient } from "@/components/account/AccountPageClient";

export const metadata: Metadata = {
  title: "Account",
  description: "Log in, sign up, or manage your Lumora account.",
};

export default function AccountPage() {
  return <AccountPageClient />;
}
