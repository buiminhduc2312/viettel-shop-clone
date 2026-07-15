import { useEffect, useMemo, useState } from "react";

import { PRODUCT_SEARCH_DEBOUNCE_MS } from "../../constants/product";
import { debounce } from "../../utils/debounce";

export const useProductSearch = (initialValue = "") => { // Hook để quản lý trạng thái tìm kiếm sản phẩm
  const [keyword, setKeyword] = useState(initialValue); // trạng thái từ khóa tìm kiếm hiện tại
  const [debouncedKeyword, setDebouncedKeyword] = useState(initialValue); // trạng thái từ khóa tìm kiếm đã được debounce
  const [submittedKeyword, setSubmittedKeyword] = useState(initialValue); // trạng thái từ khóa tìm kiếm đã được submit

  const updateDebouncedKeyword = useMemo( // sử dụng useMemo để tạo hàm debounce chỉ khi component mount
    () => debounce((value: string) => setDebouncedKeyword(value), PRODUCT_SEARCH_DEBOUNCE_MS),
    []
  );

  useEffect(() => {
    updateDebouncedKeyword(keyword); // gọi hàm debounce khi từ khóa tìm kiếm thay đổi

    return () => {
      updateDebouncedKeyword.cancel();
    };
  }, [keyword, updateDebouncedKeyword]);

  useEffect(() => {
    setKeyword(initialValue);
    setDebouncedKeyword(initialValue);
    setSubmittedKeyword(initialValue);
  }, [initialValue]);

  const submitKeyword = (value = keyword) => {
    const nextKeyword = value.trim();
    updateDebouncedKeyword.cancel();
    setKeyword(value);
    setDebouncedKeyword(value);
    setSubmittedKeyword(nextKeyword);
  };

  return {
    keyword,
    setKeyword,
    debouncedKeyword,
    submittedKeyword,
    submitKeyword,
  };
};
