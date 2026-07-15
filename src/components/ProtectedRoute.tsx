import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";
import { getAccessToken } from "../utils/authSession";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // lấy ra đường dẫn hiện tại 
  const location = useLocation();
  const { currentUser } = useAuth(); // lấy thông tin user từ Global State
  const accessToken = getAccessToken(); // lấy Token ra xem user có hợp lệ ko

  if (!accessToken || !currentUser) { // nếu ko nhận diện đc Token hay User 
    return <Navigate to="/login" replace state={{ from: location }} />; // chuyển về Login
  }
  // nếu đúng user và Token thì hiển thị nd web bên trong 
  return <>{children}</>;
};

export default ProtectedRoute;
