import MainLayout from "@/layout/MainLayout";

export default function MusicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <MainLayout>{children}</MainLayout>;
}
