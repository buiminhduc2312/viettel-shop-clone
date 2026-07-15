import { useMemo, useState } from "react";

import { PRODUCT_PRICE_RANGES } from "../../constants/product";
import type { ProductFilterState } from "../../types/product";

export const useProductFilters = (initialState?: Partial<ProductFilterState>) => {
  const [category, setCategory] = useState(initialState?.category ?? "");
  const [brand, setBrand] = useState(initialState?.brand ?? "");
  const [priceRange, setPriceRange] = useState(initialState?.priceRange ?? "");
  const [stock, setStock] = useState<ProductFilterState["stock"]>(initialState?.stock ?? "");

  const selectedPriceRange = useMemo(
    () => PRODUCT_PRICE_RANGES.find((option) => option.value === priceRange),
    [priceRange]
  );

  return {
    category,
    setCategory,
    brand,
    setBrand,
    priceRange,
    setPriceRange,
    stock,
    setStock,
    priceMin: selectedPriceRange?.min,
    priceMax: selectedPriceRange?.max,
  };
};
