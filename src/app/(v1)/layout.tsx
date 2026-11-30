import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

/* The August 2026 audit, unchanged. Lives at "/". */
export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
