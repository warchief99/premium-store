import AdminLayout from "@/components/layout/AdminLayout";

type Props = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: Props) {
  return <AdminLayout>{children}</AdminLayout>;
}