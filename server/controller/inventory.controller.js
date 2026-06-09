import Admin from "../models/admin.model.js";
import Employee from "../models/employee.model.js";
import inventory from "../models/inventory.model.js";


export async function registerProductController(req, res) {
  try {
    const {
      name,
      sku,
      category,
      brand,
      description,
      quantity,
      minStockLevel,
      costPrice,
      sellingPrice,
      supplier,
      location,
    } = req.body;

    // Basic validation
    if (!name || !sku || !category || costPrice == null || sellingPrice == null) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing",
      });
    }

    const existingProduct = await inventory.findOne({ sku });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "SKU already exists",
      });
    }

    // Auto status 
    let status = "In Stock";
    if (quantity === 0) status = "Out of Stock";
    else if (quantity <= minStockLevel) status = "Low Stock";

    const newProduct = await inventory.create({
      name,
      sku,
      category,
      brand,
      description,
      quantity,
      minStockLevel,
      costPrice,
      sellingPrice,
      status,
      supplier,
      location,
      createdBy: "admin",
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      data: newProduct,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}


export async function getAllProductsController(req, res) {
  try {
    const { category, status } = req.query;

    let filter = {};

    // Category filter
    if (category && category !== "All") {
      filter.category = decodeURIComponent(category).trim();
    }

    if (status === "out") {
  filter.status = "Out of Stock";
} else if (status === "low") {
  filter.status = "Low Stock";
} else if (status === "in") {
  filter.status = "In Stock";
}





    // Fetch products
    const products = await inventory.find(filter).sort({ createdAt: -1 });

    // Calculate stats
    const totalUnits = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalCostValue = products.reduce(
      (sum, p) => sum + p.quantity * p.costPrice,
      0
    );

    const totalSellingValue = products.reduce(
      (sum, p) => sum + p.quantity * p.sellingPrice,
      0
    );
    const totalProducts = products.length;

    // Count Low Stock / Out of Stock using `status` field
    const lowStockCount = products.filter(p => p.status === "Low Stock").length;
    const outOfStockCount = products.filter(p => p.status === "Out of Stock").length;

    // Format totalValue to K / L / Cr
    const formatValue = (num) => {
      if (num >= 1e7) return (num / 1e7).toFixed(2) + " Cr";
      if (num >= 1e5) return (num / 1e5).toFixed(2) + " L";
      if (num >= 1e3) return (num / 1e3).toFixed(2) + " K";
      return num.toString();
    };

    const totalProfit = products.reduce(
  (sum, p) =>
    sum + (p.quantity || 0) * ((p.sellingPrice || 0) - (p.costPrice || 0)),
  0
);

    return res.json({
      success: true,
      data: products,
      stats: {
        totalUnits,
        totalCostValue: formatValue(totalCostValue),     
        totalSellingValue: formatValue(totalSellingValue),
        totalProfit: formatValue(totalProfit), 
        totalProducts,
        lowStockCount,
        outOfStockCount,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}




export async function updateProductController(req, res) {
  try {
    const { id } = req.params;

    const {
      name,
      sku,
      category,
      brand,
      description,
      quantity,
      minStockLevel,
      costPrice,
      sellingPrice,
      supplier,
      location,
    } = req.body;

    // 🔐 Get user from token
    let userData;

    if (req.user.role === "admin") {
      userData = await Admin.findById(req.user.id);
    } else {
      userData = await Employee.findById(req.user.id);
    }

    if (!userData) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    // ✅ Auto updatedBy
    const updatedBy = {
      id: req.user.id,
      name: userData.name,
      role: req.user.role,
      employeeId: userData.employeeId || null
    };

    // 📦 Auto status
    let status = "In Stock";
    if (quantity === 0) status = "Out of Stock";
    else if (quantity <= minStockLevel) status = "Low Stock";

    // 🔄 Update
    const updatedProduct = await inventory.findByIdAndUpdate(
      id,
      {
        name,
        sku,
        category,
        brand,
        description,
        quantity,
        minStockLevel,
        costPrice,
        sellingPrice,
        supplier,
        location,
        updatedBy, // ✅ from token
        status,
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}



export async function deleteProductController(req, res) {
  try {
    const { id } = req.params;

    const deletedProduct = await inventory.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

export async function searchProductsController(req, res) {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query required",
      });
    }

    const products = await inventory.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { sku: { $regex: query, $options: "i" } },
      ],
    });

    return res.status(200).json({
      success: true,
      data: products,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}


export async function getSingleProductController(req, res) {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    // Find product
    const product = await inventory.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Calculations
    const totalValueCost = product.quantity * product.costPrice;
    const totalValueSelling = product.quantity * product.sellingPrice;
    const profitPerUnit = product.sellingPrice - product.costPrice;
    const totalProfit = profitPerUnit * product.quantity;

    // Profit Margin
    const profitMargin =
      product.costPrice > 0
        ? ((profitPerUnit / product.costPrice) * 100).toFixed(2)
        : 0;

    return res.status(200).json({
      success: true,
      data: {
        ...product._doc,

        // Extra computed fields
        totalValueCost,
        totalValueSelling,
        profitPerUnit,
        totalProfit,
        profitMargin: profitMargin + "%",
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}