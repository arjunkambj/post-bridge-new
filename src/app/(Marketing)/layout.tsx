import LenisProvider from "@/components/marketing/LenisProvider";
import ScrollProgress from "@/components/marketing/ScrollProgress";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LenisProvider>
      <div className="w-full max-w-full min-w-0 overflow-x-clip">
        <ScrollProgress />
        {children}
      </div>
    </LenisProvider>
  );
}
