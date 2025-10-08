"use client";

import { usePathname } from "next/navigation";
import SideBar from "@/components/layout/side-bar/side-bar";

export default function AppLayout({ children }) {
  const pathname = usePathname();

  // Саҳифаҳое, ки sidebar надоранд
  const authPages = ["/login", "/registrations"];
  const hideSidebar = authPages.some((route) =>
    pathname.startsWith(route)
  );

  return (
    <div className="flex min-h-screen">
      {!hideSidebar && <SideBar />}
      <main className="flex-1">{children}</main>
    </div>
  );
}
