"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import logo from "@/app/dmfoldenmarinecompanylogo.png"; // Adjusted path to the logo

function Home() {
  const { t } = useTranslation();
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-12 bg-gray-50 dark:bg-gray-900">
      <Image
        src={logo}
        alt="DM Golden Marine Logo"
        width={200}
        height={200}
        className="mb-8 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white">
        {t("company_name")}
      </h1>
      <p className="text-center text-gray-700 dark:text-gray-300 max-w-2xl mb-8">
        {t("company_description")}
      </p>
      <div className="flex space-x-4">
        <Link href="/en/contact" passHref>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out">
            {t("contact_button")}
          </button>
        </Link>
        <Link href="/en/products" passHref>
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out">
            {t("products_button")}
          </button>
        </Link>
      </div>
    </main>
  );
}

export default Home;
