import Fuse from "fuse.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import LoadingScreen from "../../components/LoadingScreen";
import ProductFilters from "../../components/Product/ProductFilters/ProductFilters";
import ProductGrid from "../../components/Product/ProductGrid/ProductGrid";
import ProductPagination from "../../components/Product/ProductPagination/ProductPagination";
import ProductSearch from "../../components/Product/ProductSearch/ProductSearch";
import { DEFAULT_PRODUCT_LIMIT, DEFAULT_PRODUCT_PAGE } from "../../constants/product";
import { useCart } from "../../contexts/CartContext";
import { useProductFilters } from "../../hooks/products/useProductFilters";
import { useProductPagination } from "../../hooks/products/useProductPagination";
import { useProducts } from "../../hooks/products/useProducts";
import { useProductSearch } from "../../hooks/products/useProductSearch";
import { buildProductQueryParams } from "../../utils/queryBuilder";

const getInitialPage = (pageValue: string | null) => {
  const parsedPage = Number(pageValue);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : DEFAULT_PRODUCT_PAGE;
};

const buildSuggestionSegments = (value: string, matchIndices?: ReadonlyArray<readonly [number, number]>) => {
  if (!matchIndices?.length) {
    return [{ text: value, isMatch: false }];
  }

  const segments: Array<{ text: string; isMatch: boolean }> = [];
  let cursor = 0;

  matchIndices.forEach(([start, end]) => {
    if (cursor < start) {
      segments.push({ text: value.slice(cursor, start), isMatch: false });
    }

    segments.push({ text: value.slice(start, end + 1), isMatch: true });
    cursor = end + 1;
  });

  if (cursor < value.length) {
    segments.push({ text: value.slice(cursor), isMatch: false });
  }

  return segments.filter((segment) => segment.text.length > 0);
};

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const { handleAddToCart } = useCart();
  const searchParamValue = searchParams.get("search") ?? "";
  const categoryParamValue = searchParams.get("category") ?? "";
  const brandParamValue = searchParams.get("brand") ?? "";
  const priceParamValue = searchParams.get("price") ?? "";
  const stockParamValue = (searchParams.get("stock") as "" | "in" | "out" | null) ?? "";
  const pageParamValue = searchParams.get("page");
  const lastFilterSignatureRef = useRef<string | null>(null);

  const { keyword, setKeyword, debouncedKeyword, submittedKeyword, submitKeyword } = useProductSearch(searchParamValue);
  const {
    category,
    setCategory,
    brand,
    setBrand,
    priceRange,
    setPriceRange,
    stock,
    setStock,
    priceMin,
    priceMax,
  } = useProductFilters({
    category: categoryParamValue,
    brand: brandParamValue,
    priceRange: priceParamValue,
    stock: stockParamValue,
  });

  const { currentPage, totalPages, setCurrentPage, setTotalPages, goToPage, goToNextPage, goToPreviousPage } =
    useProductPagination(getInitialPage(pageParamValue));

  useEffect(() => {
    setCategory(categoryParamValue);
  }, [categoryParamValue, setCategory]);

  useEffect(() => {
    setBrand(brandParamValue);
  }, [brandParamValue, setBrand]);

  useEffect(() => {
    setPriceRange(priceParamValue);
  }, [priceParamValue, setPriceRange]);

  useEffect(() => {
    setStock(stockParamValue);
  }, [setStock, stockParamValue]);

  useEffect(() => {
    const filterSignature = JSON.stringify({
      search: submittedKeyword,
      category,
      brand,
      priceRange,
      stock,
    });

    if (lastFilterSignatureRef.current === null) {
      lastFilterSignatureRef.current = filterSignature;
      return;
    }

    if (lastFilterSignatureRef.current !== filterSignature) {
      lastFilterSignatureRef.current = filterSignature;
      setCurrentPage(DEFAULT_PRODUCT_PAGE);
    }
  }, [brand, category, priceRange, setCurrentPage, stock, submittedKeyword]);

  const queryParams = useMemo(
    () => ({
      category,
      brand,
      priceMin,
      priceMax,
      stock: stock || undefined,
    }),
    [brand, category, priceMax, priceMin, stock]
  );

  const { data, isLoading, isFetching } = useProducts(queryParams, { fetchAllPages: true });
  const fuse = useMemo(
    () =>
      new Fuse(data?.items ?? [], { // fuse.js để tìm kiếm sản phẩm theo tên, thương hiệu và danh mục
        keys: [
          { name: "name", weight: 0.6 },
          { name: "brand", weight: 0.25 },
          { name: "category", weight: 0.15 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
        includeMatches: true,
      }),
    [data?.items]
  );

  const suggestions = useMemo(() => { // gợi ý tìm kiếm dựa trên từ khóa đã nhập, sử dụng fuse.js để tìm kiếm trong danh sách sản phẩm
    const searchValue = debouncedKeyword.trim(); 

    if (!searchValue) { // nếu từ khóa tìm kiếm rỗng, trả về mảng rỗng
      return [];
    }

    const seenNames = new Set<string>(); // để tránh trùng lặp tên sản phẩm trong gợi ý

    return fuse 
      .search(searchValue, { limit: 10 })
      .reduce<Array<{ value: string; segments: Array<{ text: string; isMatch: boolean }> }>>((accumulator, result) => {
        const productName = result.item.name;

        if (!productName || seenNames.has(productName)) {
          return accumulator;
        }

        seenNames.add(productName);

        const nameMatch = result.matches?.find((match) => match.key === "name");

        accumulator.push({
          value: productName,
          segments: buildSuggestionSegments(productName, nameMatch?.indices),
        });

        return accumulator;
      }, [])
      .slice(0, 5);
  }, [debouncedKeyword, fuse]);

  const searchedProducts = useMemo(() => {
    const items = data?.items ?? [];
    const searchValue = submittedKeyword.trim();

    if (!searchValue) {
      return items;
    }

    return fuse.search(searchValue).map((result) => result.item);
  }, [data?.items, fuse, submittedKeyword]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * DEFAULT_PRODUCT_LIMIT;
    return searchedProducts.slice(startIndex, startIndex + DEFAULT_PRODUCT_LIMIT);
  }, [currentPage, searchedProducts]);

  useEffect(() => {
    const nextTotalPages = Math.max(Math.ceil(searchedProducts.length / DEFAULT_PRODUCT_LIMIT), 1);
    setTotalPages(nextTotalPages);

    if (currentPage > nextTotalPages) {
      setCurrentPage(nextTotalPages);
    }
  }, [currentPage, searchedProducts.length, setCurrentPage, setTotalPages]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  useEffect(() => {
    const nextParams = buildProductQueryParams({
      search: submittedKeyword,
      category,
      brand,
      priceMin,
      priceMax,
      stock: stock || undefined,
      page: currentPage !== DEFAULT_PRODUCT_PAGE ? currentPage : undefined,
      limit: undefined,
    });

    if (priceRange) {
      nextParams.price = priceRange;
      delete nextParams.priceMin;
      delete nextParams.priceMax;
    }

    setSearchParams(
      Object.entries(nextParams).map(([key, value]) => [key, String(value)] as [string, string])
    );
  }, [brand, category, currentPage, priceMax, priceMin, priceRange, setSearchParams, stock, submittedKeyword]);

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    setIsSuggestionsOpen(Boolean(value.trim()));
  };

  const handleSubmitSearch = () => {
    submitKeyword(keyword);
    setIsSuggestionsOpen(false);
  };

  const handleSuggestionSelect = (value: string) => {
    submitKeyword(value);
    setIsSuggestionsOpen(false);
  };

  const handleSuggestionsClose = () => {
    setIsSuggestionsOpen(false);
  };

  const handleSearchFocus = () => {
    if (keyword.trim() && suggestions.length > 0) {
      setIsSuggestionsOpen(true);
    }
  };

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "32px 20px 48px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <p style={{ margin: 0, color: "#ee0033", fontWeight: 700 }}>Danh mục sản phẩm</p>
        <h1 style={{ margin: 0, fontSize: "36px", color: "#1f2937" }}>Tìm kiếm sản phẩm phù hợp</h1>
        <p style={{ margin: 0, color: "#64748b" }}>
          Tìm theo tên, lọc theo danh mục, thương hiệu, giá và trạng thái tồn kho.
        </p>
      </div>

      <ProductSearch
        value={keyword}
        onChange={handleKeywordChange}
        onSubmit={handleSubmitSearch}
        suggestions={suggestions}
        isSuggestionsOpen={isSuggestionsOpen && suggestions.length > 0 && Boolean(keyword.trim())}
        onSuggestionSelect={handleSuggestionSelect}
        onSuggestionsClose={handleSuggestionsClose}
        onFocus={handleSearchFocus}
      />
      <ProductFilters
        category={category}
        onCategoryChange={setCategory}
        brand={brand}
        onBrandChange={setBrand}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        stock={stock}
        onStockChange={setStock}
      />

      {isLoading ? (
        <LoadingScreen text="Đang tải danh sách sản phẩm..." />
      ) : (
        <>
          {isFetching && <div style={{ color: "#64748b", fontSize: "14px" }}>Đang cập nhật kết quả...</div>}
          <ProductGrid products={paginatedProducts} onAddToCart={handleAddToCart} />
          <ProductPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            onPrevious={goToPreviousPage}
            onNext={goToNextPage}
          />
        </>
      )}
    </main>
  );
};

export default ProductsPage;
