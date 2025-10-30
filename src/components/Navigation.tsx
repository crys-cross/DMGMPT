"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import logo from "../app/dmfoldenmarinecompanylogo.png";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const ThemeToggle = dynamic(() => import("./ThemeToggle"), { ssr: false });
const LanguageToggle = dynamic(() => import("./LanguageToggle"), {
  ssr: false,
});

const Navigation = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const params = useParams();
  const pathname = usePathname();
  const [currentLocale, setCurrentLocale] = useState("en");

  useEffect(() => {
    const locale = (params?.locale as string) || "en";
    setCurrentLocale(locale);
  }, [params]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: `/${currentLocale}`, label: t("home") },
    { href: `/${currentLocale}/products`, label: t("products") },
    { href: `/${currentLocale}/contact`, label: t("contact_us") },
  ];

  return (
    <nav className="bg-background border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo and brand */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src={logo}
              alt="DM Golden Marine Logo"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="text-xl md:text-2xl font-bold text-foreground">
              {t("company_name")}
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMenu}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 pt-2 border-t border-border">
                <ThemeToggle />
                <LanguageToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
