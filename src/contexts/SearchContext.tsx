/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// Định nghĩa khuôn mẫu cho kho tìm kiếm
interface SearchContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

// Thành phần cung cấp dữ liệu
export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <SearchContext.Provider value={{ searchTerm, setSearchTerm }}>
      {children}
    </SearchContext.Provider>
  );
};

// Hàm tiện ích để các trang khác lấy dữ liệu ra dùng
export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearch phải dùng trong SearchProvider");
  return context;
};
