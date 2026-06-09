import {
    Select,
    MenuItem,
    FormControl
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import React, { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";

const EditProductDialog = ({ open, onClose, product, onSuccess }) => {

  ;

    const context = useContext(Mycontext);
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    brand: "",
    description: "",
    quantity: "",
    minStockLevel: "",
    costPrice: "",
    sellingPrice: "",
    supplierName: "",
    supplierContact: "",
    supplierEmail: "",
    location: "",
    updatedBy: "",
  });

  // 🔥 Prefill data when dialog opens
useEffect(() => {
  if (!product) return;

  // Delay form filling to next render
  const timer = setTimeout(() => {
    setFormData({
      name: product.name || "",
      sku: product.sku || "",
      category: product.category || "",
      brand: product.brand || "",
      description: product.description || "",
      quantity: product.quantity || "",
      minStockLevel: product.minStockLevel || "",
      costPrice: product.costPrice || "",
      sellingPrice: product.sellingPrice || "",
      supplierName: product.supplier?.name || "",
      supplierContact: product.supplier?.contact || "",
      supplierEmail: product.supplier?.email || "",
      location: product.location || "",
      updatedBy: "",
    });
  }, 0);

  return () => clearTimeout(timer);
}, [product]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update API
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
            formData.name === "" ||
            formData.sku === "" ||
            formData.category === "" ||
            formData.quantity === "" ||
            formData.costPrice === "" ||
            formData.sellingPrice === "" 
        ) {
            context.openalert("Error", "Please fill required fields");
            return;
        }

       

    try {
       const token = localStorage.getItem("token");
       console.log("Token:", token); // Debugging line
      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/inventory/update/${product._id}`,
        {
          method: "PUT",
          headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("token")
        },
          
          body: JSON.stringify({
            name: formData.name,
            sku: formData.sku,
            category: formData.category,
            brand: formData.brand,
            description: formData.description,
            quantity: Number(formData.quantity),
            minStockLevel: Number(formData.minStockLevel),
            costPrice: Number(formData.costPrice),
            sellingPrice: Number(formData.sellingPrice),
            supplier: {
              name: formData.supplierName,
              contact: formData.supplierContact,
              email: formData.supplierEmail,
            },
            location: formData.location,
            
          }),
        }
      );

      const result = await res.json();

      

      context.openalert("Success", result.message);
      onSuccess();   
      onClose();     

    } catch (err) {
      console.error(err);
      context.openalert("Error", "Failed to update product");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
     
      <div className="bg-white w-full max-w-4xl p-6 rounded-xl shadow-lg overflow-y-auto max-h-[90vh]">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Edit Product</h2>
          <button onClick={onClose} className="text-gray-500">✖</button>
        </div>

       
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

  
  <input
    name="name"
    value={formData.name}
    onChange={handleChange}
    placeholder="Product Name"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* SKU */}
  <input
    name="sku"
    value={formData.sku}
    onChange={handleChange}
    placeholder="SKU"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Brand */}
  <input
    name="brand"
    value={formData.brand}
    onChange={handleChange}
    placeholder="Brand"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Description */}
  <input
    name="description"
    value={formData.description}
    onChange={handleChange}
    placeholder="Description"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* CATEGORY */}
  <FormControl fullWidth size="small">
    <Select
      name="category"
      value={formData.category}
      onChange={handleChange}
      displayEmpty
      IconComponent={KeyboardArrowDownIcon}
      sx={{
        height: "45px",
        borderRadius: "10px",
        fontSize: "15px",
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#d1d5db",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#22c55e",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#22c55e",
          borderWidth: "2px",
        },
      }}
    >
      {[
        "Electronics",
        "Clothing",
        "Food & Beverage",
        "Office Supplies",
        "Raw Materials",
        "Packaging",
      ].map((item) => (
        <MenuItem key={item} value={item}>
          {item}
        </MenuItem>
      ))}
    </Select>
  </FormControl>

  {/* Quantity */}
  <input
    name="quantity"
    type="number"
    value={formData.quantity}
    onChange={handleChange}
    placeholder="Quantity"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Min Stock */}
  <input
    name="minStockLevel"
    type="number"
    value={formData.minStockLevel}
    onChange={handleChange}
    placeholder="Min Stock Level"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Cost Price */}
  <input
    name="costPrice"
    type="number"
    value={formData.costPrice}
    onChange={handleChange}
    placeholder="Cost Price"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Selling Price */}
  <input
    name="sellingPrice"
    type="number"
    value={formData.sellingPrice}
    onChange={handleChange}
    placeholder="Selling Price"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Supplier Name */}
  <input
    name="supplierName"
    value={formData.supplierName}
    onChange={handleChange}
    placeholder="Supplier Name"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Supplier Contact */}
  <input
    name="supplierContact"
    value={formData.supplierContact}
    onChange={handleChange}
    placeholder="Supplier Contact"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Supplier Email */}
  <input
    name="supplierEmail"
    value={formData.supplierEmail}
    onChange={handleChange}
    placeholder="Supplier Email"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />

  {/* Location */}
  <input
    name="location"
    value={formData.location}
    onChange={handleChange}
    placeholder="Warehouse Location"
    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
  />


 

  <div className="md:col-span-2">
    <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-all">
      Update Product
    </button>
  </div>

</form>
      </div>
    </div>
  );
};

export default EditProductDialog;