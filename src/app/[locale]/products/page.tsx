"use client";

import React from "react";
import { useTranslation } from "react-i18next";

const Products = () => {
  const { t } = useTranslation();

  const fishProducts = [
    {
      name: t("grouper"),
      species: [
        t("coral_grouper"),
        t("brown_marbled_grouper"),
        t("highfin_grouper"),
        t("camouflage_grouper"),
        t("leopard_coral_grouper"),
      ],
    },
    {
      name: t("asian_swamp_eel"),
      species: [t("asian_smap_eel_species")],
    },
  ];

  const molluskProducts = [
    {
      name: t("blood_cockle"),
      species: [t("blood_cockle_species")],
    },
    {
      name: t("corrugated_lucine"),
      species: [t("corrugated_lucine_species")],
    },
    {
      name: t("undulate_venus"),
      species: [t("undulate_venus_species")],
    },
    {
      name: t("crucifix_crab"),
      species: [t("crucifix_crab_species")],
    },
    {
      name: t("longlegged_spiny_lobster"),
      species: [t("longlegged_spiny_lobster_species")],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-800 dark:text-white">
        {t("our_products")}
      </h1>

      <div className="grid gap-8 md:gap-12">
        {/* Fish Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800 dark:text-white">
            {t("fish")}
          </h2>
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {fishProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-xl font-medium mb-4 text-gray-800 dark:text-white">
                  {product.name}
                </h3>
                <ul className="space-y-2">
                  {product.species.map((species, speciesIndex) => (
                    <li
                      key={speciesIndex}
                      className="flex items-start text-gray-700 dark:text-gray-300"
                    >
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></span>
                      <span>{species}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Mollusk Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800 dark:text-white">
            {t("mollusk")}
          </h2>
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {molluskProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-xl font-medium mb-4 text-gray-800 dark:text-white">
                  {product.name}
                </h3>
                <ul className="space-y-2">
                  {product.species.map((species, speciesIndex) => (
                    <li
                      key={speciesIndex}
                      className="flex items-start text-gray-700 dark:text-gray-300"
                    >
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></span>
                      <span>{species}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Products;
