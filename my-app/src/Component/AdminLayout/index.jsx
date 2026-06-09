import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Mycontext } from "../../App";


const AdminLayout = () => {
  const { role, loading } = useContext(Mycontext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (role !== "admin") {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default AdminLayout
