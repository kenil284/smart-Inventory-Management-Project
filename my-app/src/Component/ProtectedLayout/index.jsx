import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";


import { Mycontext } from "../../App";
import Header from "../Header";

const ProtectedLayout = () => {
  const { isLogin, loading } = useContext(Mycontext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isLogin) {
  return <Navigate to="/login" />;
}

  return (
    <>
      <Header />
      <div className="mt-16 w-full max-w-full overflow-x-hidden">
        <Outlet />
      </div>
    </>
  );
};

export default ProtectedLayout;