import { useEffect, useState } from "react";

export const useProductPagination = (initialPage = 1, initialTotalPages = 1) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);

  useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);
  };

  const goToNextPage = () => goToPage(currentPage + 1);
  const goToPreviousPage = () => goToPage(currentPage - 1);

  return {
    currentPage,
    totalPages,
    setCurrentPage,
    setTotalPages,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  };
};
