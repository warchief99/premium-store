import MainLayout from "@/components/layout/MainLayout";

type Props = {
  children: React.ReactNode;
};

export default function StoreLayout({ children }: Props) {
  return <MainLayout>{children}</MainLayout>;
}