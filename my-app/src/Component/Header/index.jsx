import React, { useContext } from 'react'
import { Package, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Mycontext } from '../../App';

const Header = () => {

  const navigate = useNavigate();
  const context = useContext(Mycontext);

  const handleLogout = () => {
    localStorage.removeItem("token");

    // reset context
    context.setRole(null);
    context.setisLogin(false);

    context.openalert("Success", "Logged out successfully");

    // redirect to login
    navigate("/login");
  };

  return (
    <header className="border-b bg-white fixed w-full z-10 top-0">
      <div className=" px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between">
        
        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-xl">
            <Package className="h-6 w-6 text-green-600" />
          </div>

          <div>
            <h1 className="text-xl font-bold">SmartStock</h1>
            <p className="text-xs text-gray-500">
              Inventory Management
            </p>
          </div>
        </div>

        {/* RIGHT SIDE (ROUTING LINK) */}
        {/* <Link
          to="/Add-Product"
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <Plus className="h-4 w-4" />
          Add Item
        </Link> */}

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>
    </header>
  );
}

export default Header
