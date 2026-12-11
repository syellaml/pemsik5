import { Outlet } from "react-router-dom";

import Forbidden from "@/Pages/Admin/Components/Forbidden";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

// Dipakai membungkus elemen, atau sebagai layout route tanpa children (merender <Outlet />)
const RequirePermission = ({ permission, children }) => {
  const { can } = useAuthStateContext();

  if (!can(permission)) return <Forbidden />;

  return children ?? <Outlet />;
};

export default RequirePermission;