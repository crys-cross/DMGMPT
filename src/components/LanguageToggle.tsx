"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";
import i18nConfig from "@/config/i18n-config";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [mounted, setMounted] = useState(false);
  const [currentLocale, setCurrentLocale] = useState("en");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      const locale = (params?.locale as string) || "en";
      setCurrentLocale(locale);
    }
  }, [params, mounted]);

  const changeLanguage = (newLocale: string) => {
    if (newLocale === currentLocale) return;

    try {
      const segments = pathname.split("/");
      const currentLocaleFromPath = segments[1];
      const remainingPath = segments.slice(2).join("/") || "/";

      let newPath;
      if (i18nConfig.locales.includes(currentLocaleFromPath)) {
        newPath = `/${newLocale}${remainingPath ? "/" + remainingPath : ""}`;
      } else {
        newPath = `/${newLocale}${pathname}`;
      }

      // Change language and navigate without reload
      i18n.changeLanguage(newLocale);
      router.replace(newPath);
    } catch (error) {
      console.error("Error changing language:", error);
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Globe className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {i18nConfig.locales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            onClick={() => changeLanguage(locale)}
            className={locale === currentLocale ? "bg-accent" : ""}
          >
            {locale === "en" ? "English" : "中文"}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
