"use client";

import { useEffect, useState, useMemo } from "react";
import "./globals.css";
import BottomNavigation from "@/components/layout/bottom-navigation/bottom-navigation";
import MiniSideBar from "@/components/layout/mini-side-bar/mini-side-bar";
import SideBar from "@/components/layout/side-bar/side-bar";
import { usePathname } from "next/navigation";
import TranslatorProvider from "@/components/providers/translator-provider";
import ThemeWrapper from "@/components/providers/theme-provider"; // handles ThemeProvider + CssBaseline internally

export default function RootLayout({ children }) {
  const [windowWidth, setWindowWidth] = useState(0);
  const pathname = usePathname();

  const authPages = ["/login", "/registrations"];
  const isAuthPage = authPages.includes(pathname);

  // resize listener
  useEffect(() => {
    if (typeof window === "undefined") return;
    setWindowWidth(window.innerWidth);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const barType = useMemo(() => {
    if (windowWidth <= 767) return "bottom";
    if (windowWidth <= 1279 || pathname === "/search" || pathname.includes("chat"))
      return "minibar";
    return "bar";
  }, [windowWidth, pathname]);

  const wrapWithBar = (content) => {
    switch (barType) {
      case "bottom":
        return <BottomNavigation>{content}</BottomNavigation>;
      case "minibar":
        return <MiniSideBar>{content}</MiniSideBar>;
      default:
        return <SideBar>{content}</SideBar>;
    }
  };

  return (
    <TranslatorProvider>
      <html lang="en">
        <body className="h-full">
          {/* ThemeWrapper already contains ThemeProvider and CssBaseline */}
          <ThemeWrapper>
            {isAuthPage ? (
              <main className="flex items-center justify-center min-h-screen bg-gray-100">
                {children}
              </main>
            ) : (
              wrapWithBar(children)
            )}
          </ThemeWrapper>
        </body>
      </html>
    </TranslatorProvider>
  );
}
