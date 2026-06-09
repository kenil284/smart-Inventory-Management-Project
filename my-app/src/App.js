
import { Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import Index from './Pages/Index';
import Header from './Component/Header';
import AddProduct from './Pages/AddProduct';
import { createContext, useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ProductDetails from './Pages/ProductDetails';
import Login from './Pages/login';
import Signup from './Pages/Signup';
import Employee from './Pages/Employee';
import { jwtDecode } from 'jwt-decode';
import ProtectedLayout from './Component/ProtectedLayout';
import AdminLayout from './Component/AdminLayout';

export const Mycontext = createContext();

function App() {

  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  const [isLogin, setisLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  const openalert = (status, msg) => {
    if (status == "Success") {
      toast.success(msg)
    }
    if (status == "Error") {
      toast.error(msg)
    }
  }

  

  useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      const decoded = jwtDecode(token);

      const currentTime = Date.now() / 1000; 

      
      if (decoded.exp < currentTime) {
        handleLogout("Session expired. Please login again.");
        return;
      }

      
      setRole(decoded.role);
      setisLogin(true);

      //  Auto logout when token expires
      const timeLeft = (decoded.exp - currentTime) * 1000;
      console.log("Token expires in (ms):", timeLeft);

      setTimeout(() => {
        handleLogout("Session expired. Please login again.");
      }, timeLeft);

    } catch (err) {
      handleLogout("Invalid token");
    }
  }

  setLoading(false);
}, []);

const handleLogout = (message) => {
  localStorage.removeItem("token");
  setisLogin(false);
  setRole(null);

  openalert("Error", message); 

  navigate("/login");
};

  console.log("App Rendered with role:", role, "and isLogin:", isLogin);  

  let contextValue = {
    openalert: openalert,
    role,
    setRole,
    isLogin,
    setisLogin,
     loading 
  }

  return (

    <>

      <Mycontext.Provider value={contextValue}>
        

          <Routes>

  {/* PUBLIC */}
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />

  {/*  PROTECTED LAYOUT */}
  <Route element={<ProtectedLayout />}>
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/" element={<Index />} />
    
  </Route>

  {/* ADMIN ONLY */}
    <Route element={<AdminLayout />}>
      <Route path="/create-employee" element={<Employee />} />
      <Route path="/Add-Product" element={<AddProduct />} />
    </Route>

</Routes>

      
      </Mycontext.Provider>

      <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}

export default App;
