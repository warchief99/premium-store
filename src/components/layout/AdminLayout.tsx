import AdminLayoutClient from "@/app/(admin)/AdminLayoutClient";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}