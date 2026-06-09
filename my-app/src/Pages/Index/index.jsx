import React, { useContext, useEffect, useState } from 'react'

import { Package, AlertTriangle, LayoutGrid, IndianRupee } from "lucide-react";

import StatCard from '../../Component/Statcard';
import Stocktable from '../../Component/Stocktable';
import { Mycontext } from '../../App';
import { Link } from 'react-router-dom';


const Index = () => {

    const context = useContext(Mycontext);
    const role = context.role;

    const [inventoryData, setInventoryData] = useState([]);
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [stats, setStats] = useState({
        totalUnits: 0,
        totalValue: 0,
        totalProducts: 0,
        lowStockCount: 0,
        outOfStockCount: 0,
    });
    const [loading, setLoading] = useState(false);


    const fetchProducts = async (cat = category, stat = status) => {
        try {
            setLoading(true);


            const params = new URLSearchParams();

            if (cat !== "All") params.append("category", cat);
            if (stat !== "All") params.append("status", stat);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/inventory/getAllProducts?${params.toString()}`
            );

            const data = await res.json();

            setInventoryData(data.data);
            setStats(data.stats);
            setLoading(false);

        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {

        fetchProducts();

    }, [category, status])



    return (
        <div>
{role === "admin" && (
            <div className="flex justify-between items-center my-4 mx-5">
                <h2 className="text-2xl font-bold">Inventory Dashboard</h2>
                
                    <div className="flex gap-3">
                        <Link
                            to="/add-product"
                            className="bg-green-600 text-white px-4 py-2 rounded-lg"
                        >
                            + Add Product
                        </Link>

                        <Link
                            to="/create-employee"
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                        >
                            + Create Employee
                        </Link>
                    </div>
                

            </div>

            )}
            <div className="statCard mt-5 px-4 sm:px-6 lg:px-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

                <StatCard
                    title="Total Units"
                    value={stats.totalUnits.toLocaleString()}
                    subtitle={`${stats.totalProducts} products`}
                    Icon={Package}
                />

                <StatCard
                    title="Low Stock Alerts"
                    value={stats.lowStockCount}
                    subtitle={`${stats.outOfStockCount} out of stock`}
                    Icon={AlertTriangle}
                />

                <StatCard
                    title="Total Cost Value"
                    value={stats.totalCostValue}
                    Icon={IndianRupee}
                />

                <StatCard
                    title="Total Selling Value"
                    value={stats.totalSellingValue}
                    subtitle={`Total Profit ₹${stats.totalProfit || 0} `}
                    Icon={IndianRupee}
                />

                <StatCard
                    title="Categories"
                    value={6}
                    subtitle={`${stats.totalProducts} total SKUs`}
                    Icon={LayoutGrid}
                />

            </div>

            <div className='stocktable'>
                <Stocktable fetchProducts={fetchProducts} setInventoryData={setInventoryData} inventoryData={inventoryData} setCategory={setCategory} setStatus={setStatus} category={category} status={status} loading={loading} setLoading={setLoading} />
            </div>
        </div>
    )
}

export default Index
