'use client'
import dynamic from "next/dynamic";
import { HeroHeader } from "@/components/header";
import { usePathname } from "next/navigation";

const GSAPProvider = dynamic(() => import("@/components/GSAPProvider"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Pages where the header should be hidden
  const hideHeaderOn = ["/gallery"];

  return (
    <GSAPProvider>
      {!hideHeaderOn.includes(pathname) && <HeroHeader />}
      <SmoothScroll>
        {children}
      </SmoothScroll>
    </GSAPProvider>
  );
}
