export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-[#eef0f8]" suppressHydrationWarning>
      {children}
    </div>
  );
}
