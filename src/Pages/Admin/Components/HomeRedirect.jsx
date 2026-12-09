import { Navigate } from "react-router-dom";

import Forbidden from "@/Pages/Admin/Components/Forbidden";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { getHomePath } from "@/Utils/Constants/Permissions";

// Halaman /admin: arahkan ke menu pertama yang boleh diakses user
const HomeRedirect = () => {
  const { user } = useAuthStateContext();
  const path = getHomePath(user);

  return path ? <Navigate to={path} replace /> : <Forbidden />;
};

export default HomeRedirect;