import { Router } from "express";
import { deleteProductController, getAllProductsController, getSingleProductController, registerProductController, searchProductsController, updateProductController } from "../controller/inventory.controller.js";
import { auth } from "../middleware/auth.js";


const inventoryRouter = Router();



inventoryRouter.post("/register",registerProductController);
inventoryRouter.get("/getAllProducts",getAllProductsController)
inventoryRouter.put("/update/:id",auth, updateProductController);
inventoryRouter.delete("/delete/:id", auth, deleteProductController);
inventoryRouter.get("/search", searchProductsController);
inventoryRouter.get("/product/:id", getSingleProductController);

export default inventoryRouter;