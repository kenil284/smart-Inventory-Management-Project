import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  const fetchProduct = async () => {
    try {
      const res = await fetch(
                `${process.env.REACT_APP_API_URL}/inventory/product/${id}`
            );

      const data = await res.json();

      if (data.success) {
        setProduct(data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);


  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!product) {
    return <div className="p-6">Product not found</div>;
  }



const stockPercent = Math.min(
  (product.quantity / product.minStockLevel) * 100,
  100
);

  const getStatusStyle = (status) => {
    if (status === "In Stock") return "bg-green-100 text-green-600";
    if (status === "Out of Stock") return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gray-100 min-h-screen">

  {/* HEADER */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div>
      <h1 className="text-xl sm:text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-500 text-sm">SKU: {product.sku}</p>
    </div>

    <span
      className={`px-4 py-1 rounded-full text-sm font-medium w-fit ${getStatusStyle(
        product.status
      )}`}
    >
      {product.status}
    </span>
  </div>



<div className="bg-white p-5 rounded-2xl shadow">
  <h2 className="mb-3 font-semibold">Stock Health</h2>

  <div className="w-full bg-gray-200 rounded-full h-3">
    <div
      className={`h-3 rounded-full ${
        stockPercent > 70
          ? "bg-green-500"
          : stockPercent > 30
          ? "bg-yellow-500"
          : "bg-red-500"
      }`}
      style={{ width: `${stockPercent}%` }}
    ></div>
  </div>

  <p className="text-sm mt-2 text-gray-500">
    {product.quantity} / {product.minStockLevel}
  </p>
</div>

  {/* QUICK STATS */}
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-xs text-gray-500">Quantity</p>
      <p className="text-lg font-semibold">{product.quantity}</p>
    </div>

    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-xs text-gray-500">Cost Price</p>
      <p className="text-lg font-semibold">₹{product.costPrice}</p>
    </div>

    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-xs text-gray-500">Selling Price</p>
      <p className="text-lg font-semibold">₹{product.sellingPrice}</p>
    </div>

    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-xs text-gray-500">Profit / Unit</p>
      <p className="text-lg font-semibold text-green-600">
        ₹{product.profitPerUnit}
      </p>
    </div>
  </div>

  {/* MAIN GRID */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

    {/* LEFT SIDE */}
    <div className="lg:col-span-2 space-y-6">

      {/* Pricing */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Pricing Details</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <p>Cost: ₹{product.costPrice}</p>
          <p>Selling: ₹{product.sellingPrice}</p>
          <p className="text-green-600 font-medium">
            Total Profit: ₹{product.totalProfit}
          </p>
          <p className="text-blue-600 font-medium">
            Margin: {product.profitMargin}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Description</h2>
        <p className="text-gray-600 text-sm">
          {product.description || "No description provided"}
        </p>
      </div>

      {/* Supplier */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Supplier Info</h2>
        <div className="text-sm space-y-1">
          <p>Name: {product.supplier?.name || "N/A"}</p>
          <p>Contact: {product.supplier?.contact || "N/A"}</p>
          <p>Email: {product.supplier?.email || "N/A"}</p>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="space-y-6">

      {/* Stock */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Stock Info</h2>
        <p className="text-sm">Quantity: {product.quantity}</p>
        <p className="text-sm">Min Level: {product.minStockLevel}</p>
      </div>

      {/* Value */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Inventory Value</h2>
        <p className="text-sm">Cost Value: ₹{product.totalValueCost}</p>
        <p className="text-sm">Selling Value: ₹{product.totalValueSelling}</p>
      </div>

      {/* Metadata */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="font-semibold mb-3 text-gray-700">Metadata</h2>
        <div className="text-xs text-gray-500 space-y-1">
          <p>Created By: {product.createdBy}</p>
          <p>
  Updated By:{" "}
  {product.updatedBy
    ? `${product.updatedBy.name} ${
        product.updatedBy.employeeId
          ? `(${product.updatedBy.employeeId})`
          : "(Admin)"
      }`
    : "N/A"}
</p>
          <p>Created: {new Date(product.createdAt).toLocaleString()}</p>
          <p>Updated: {new Date(product.updatedAt).toLocaleString()}</p>
        </div>
      </div>

    </div>
  </div>
</div>
  );
};

export default ProductDetails;