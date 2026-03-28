import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";

export default function ToolsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <>
      <Navbar />
      <ScrollRevealProvider>
        <main className="min-h-screen">{children}</main>
      </ScrollRevealProvider>
      <Footer />
    </>
  );
}
