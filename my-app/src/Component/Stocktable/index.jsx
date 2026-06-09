import React, { useContext, useEffect } from 'react'
import { Select, MenuItem } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useState } from "react";
import { Link } from 'react-router-dom';
import EditProductDialog from '../EditProductDialog';
import { Pencil, Trash2 } from "lucide-react";
import { Mycontext } from '../../App';

const Stocktable = ({ fetchProducts, inventoryData, setCategory, setStatus, category, status, setInventoryData,loading,setLoading }) => {
  const products = inventoryData;

  const context = useContext(Mycontext)

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleEdit = (item) => {
    setSelectedProduct(item);
    setOpen(true);
  };

  const handeleChange = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    if (search.trim() === "") {
      fetchProducts();
      return;
    }

    
    const delay = setTimeout(() => {
      fetchSearchProducts();
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);



  const fetchSearchProducts = async () => {
    try {
    

    
      if (search.trim() !== "") {
        setLoading(true);
        const result = await fetch(`http://localhost:5000/api/inventory/search?query=${search}`);

        const data = await result.json();

        setInventoryData(data.data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };


  const handleDelete = async (id) => {
  if (!window.confirm("Delete this product?")) return;

  try {
    const token = localStorage.getItem("token"); 

    const res = await fetch(`${process.env.REACT_APP_API_URL}/inventory/delete/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: localStorage.getItem("token"),
        "Content-Type": "application/json",
      },
    });

    const result = await res.json();

    if (!res.ok) {
      context.openalert("Error", result.message);
      return;
    }

    context.openalert("Success", result.message);
    fetchProducts();

  } catch (error) {
    context.openalert("Error", "Something went wrong");
  }
};

  return (
    <div className="p-6 bg-gray-100 ">

      

  
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name or SKU..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 "
          onChange={handeleChange}
        />
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          size="small"
          IconComponent={KeyboardArrowDownIcon} 
          className="w-[220px] bg-white "
          MenuProps={{
            PaperProps: {
              style: {
                maxHeight: 200,
                overflowY: "auto",
              },
            },
          }}
          sx={{
            borderRadius: "10px",
            height: "40px",
            fontSize: "16px",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#ddd",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#bbb",
            },
          }}
        >
          <MenuItem value="All">All Categories</MenuItem>

          <MenuItem value="Electronics">Electronics</MenuItem>

          <MenuItem value="Clothing">Clothing</MenuItem>

          <MenuItem value="Food & Beverage">Food & Beverage</MenuItem>

          <MenuItem value="Office Supplies">Office Supplies</MenuItem>

          <MenuItem value="Raw Materials">Raw Materials</MenuItem>

          <MenuItem value="Packaging">Packaging</MenuItem>
        </Select>




        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          size="small"
          IconComponent={KeyboardArrowDownIcon} 
          className="w-[220px] bg-white"
          MenuProps={{
            PaperProps: {
              style: {
                maxHeight: 200,
                overflowY: "auto",
              },
            },
          }}
          sx={{
            borderRadius: "10px",
            height: "40px",
            fontSize: "16px",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#ddd",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#bbb",
            },
          }}
        >
          <MenuItem value="All" sx={{ fontSize: "15px" }}>All Stock</MenuItem>
          <MenuItem value="in" sx={{ fontSize: "15px" }}>In Stock</MenuItem>
          <MenuItem value="low" sx={{ fontSize: "15px" }}>Low Stock</MenuItem>
          <MenuItem value="out" sx={{ fontSize: "15px" }}>Out of Stock</MenuItem>
        </Select>
      </div>

      
      <div className="bg-white rounded-xl shadow">

        
        <div className="max-h-[56vh] min-h-[53vh] overflow-y-auto overflow-x-auto">
          
            <table className="w-full text-left ">

              
              <thead className="bg-gray-100 text-gray-600 text-sm sticky top-0 z-10">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Qty</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Supplier</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              
              <tbody>
                {loading ? (
    <tr>
      <td colSpan="8">
        <div className="flex justify-center items-center h-full py-28">
          <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </td>
    </tr>
  ) :
  products.length === 0 ? (
    <tr>
      <td colSpan="8" className="text-center py-10 text-gray-500">
        No products found
      </td>
    </tr>
  ) : (
    products.map((item, index) => (
                  <tr key={index} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">
                      <Link
                        to={`/product/${item._id}`}
                        className=" hover:underline hover:text-green-500"
                      >
                        {item.name}
                      </Link>
                    </td>
                    <td className="p-4 text-gray-500">{item.sku}</td>
                    <td className="p-4">{item.category}</td>
                    <td className="p-4 font-semibold">{item.quantity}</td>
                    <td className="p-4">₹{item.sellingPrice.toFixed(2)}</td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 text-sm rounded-full ${item.status === "In Stock"
                          ? "bg-green-100 text-green-600"
                          : item.status === "Out of Stock"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-700"
                          }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4 text-gray-500">
                      {item.supplier?.name || "N/A"}
                    </td>

                    <td className="p-4 flex gap-7 items-center">

                      
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <Pencil size={18} />
                      </button>

                      {context.role === "admin" && (
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}

                    </td>
                  </tr>
                ))
                
                )}
              </tbody>

            </table>
          
        </div>
      </div>

      <EditProductDialog
        open={open}
        onClose={() => setOpen(false)}
        product={selectedProduct}
        onSuccess={fetchProducts}
      />
    </div>
  );
};


export default Stocktable
