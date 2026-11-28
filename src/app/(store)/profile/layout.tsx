import type { ReactNode } from "react";
import MainLayout from "@/components/layout/MainLayout";
import ProfilePageClient from "./ProfilePageClient";

export default function ProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
      <ProfilePageClient>{children}</ProfilePageClient>
  );
}