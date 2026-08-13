import LenisProvider from "@/components/marketing/LenisProvider";
import ScrollProgress from "@/components/marketing/ScrollProgress";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LenisProvider>
      <ScrollProgress />
      {children}
    </LenisProvider>
  );
}
