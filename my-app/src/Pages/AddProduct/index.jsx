import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Select,
    MenuItem,
    FormControl
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { Mycontext } from "../../App";

const AddProduct = ( ) => {
    const navigate = useNavigate();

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
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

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
    const res = await fetch(`${process.env.REACT_APP_API_URL}/inventory/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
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
    });

    const result = await res.json();

    
    if (!res.ok) {
        context.openalert("Error", result.message);
        return;
    }

    context.openalert("Success", result.message);
    navigate("/");

} catch (error) {
    console.error("Network Error:", error);
    context.openalert("Error", "Something went wrong. Please try again.");
}
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md border mt-6">

            <h2 className="text-2xl font-semibold mb-6">Add Product</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

    {/* Name */}
    <input
        name="name"
        placeholder="Product Name"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* SKU */}
    <input
        name="sku"
        placeholder="SKU"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Brand */}
    <input
        name="brand"
        placeholder="Brand"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Description */}
    <input
        name="description"
        placeholder="Description"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* CATEGORY (UNCHANGED) */}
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
        placeholder="Quantity"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Min Stock */}
    <input
        name="minStockLevel"
        type="number"
        placeholder="Min Stock Level"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Cost Price */}
    <input
        name="costPrice"
        type="number"
        placeholder="Cost Price"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Selling Price */}
    <input
        name="sellingPrice"
        type="number"
        placeholder="Selling Price"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Supplier Name */}
    <input
        name="supplierName"
        placeholder="Supplier Name"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Supplier Contact */}
    <input
        name="supplierContact"
        placeholder="Supplier Contact"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Supplier Email */}
    <input
        name="supplierEmail"
        placeholder="Supplier Email"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Location */}
    <input
        name="location"
        placeholder="Warehouse Location"
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
    />

    {/* Button */}
    <div className="md:col-span-2 mt-2">
        <button
            type="submit"
            className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-all"
        >
            Add Product
        </button>
    </div>

</form>
        </div>
    );
};

export default AddProduct;