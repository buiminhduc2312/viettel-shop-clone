import { useEffect, useMemo, useRef } from "react";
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

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { handleAddToCart } = useCart();
  const searchParamValue = searchParams.get("search") ?? "";
  const categoryParamValue = searchParams.get("category") ?? "";
  const brandParamValue = searchParams.get("brand") ?? "";
  const priceParamValue = searchParams.get("price") ?? "";
  const stockParamValue = (searchParams.get("stock") as "" | "in" | "out" | null) ?? "";
  const pageParamValue = searchParams.get("page");
  const lastFilterSignatureRef = useRef<string | null>(null);

  const { keyword, setKeyword, submittedKeyword, submitKeyword } =
    useProductSearch(searchParamValue);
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

  const {
    currentPage,
    totalPages,
    setCurrentPage,
    setTotalPages,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  } = useProductPagination(getInitialPage(pageParamValue));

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
      search: submittedKeyword,
      category,
      brand,
      priceMin,
      priceMax,
      stock: stock || undefined,
      page: currentPage,
      limit: DEFAULT_PRODUCT_LIMIT,
    }),
    [submittedKeyword, category, brand, priceMin, priceMax, stock, currentPage]
  );

  const { data, isLoading, isFetching } = useProducts(queryParams);
  const products = data?.items ?? [];

  useEffect(() => {
    if (data?.pagination) {
      setTotalPages(data.pagination.totalPages);
    }
  }, [data, setTotalPages]);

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
  }, [
    brand,
    category,
    currentPage,
    priceMax,
    priceMin,
    priceRange,
    setSearchParams,
    stock,
    submittedKeyword,
  ]);

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
  };

  const handleSubmitSearch = () => {
    submitKeyword(keyword);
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
        <p style={{ margin: 0, color: "#00b2ee", fontWeight: 700 }}>Danh mục sản phẩm</p>
        <h1 style={{ margin: 0, fontSize: "36px", color: "#1f2937" }}>Tìm kiếm sản phẩm phù hợp</h1>
        <p style={{ margin: 0, color: "#64748b" }}>
          Tìm theo tên, lọc theo danh mục, thương hiệu, giá và trạng thái tồn kho.
        </p>
      </div>

      <ProductSearch value={keyword} onChange={handleKeywordChange} onSubmit={handleSubmitSearch} />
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
          {isFetching && (
            <div style={{ color: "#64748b", fontSize: "14px" }}>Đang cập nhật kết quả...</div>
          )}
          <ProductGrid products={products} onAddToCart={handleAddToCart} />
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
