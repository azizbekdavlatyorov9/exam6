import { type RequestHandler, Router } from "express";
import { addCategory, deleteCategory, getAllCategories, getOneCategory, getProductsByCategory, updateCategory } from "../controller/category.controller.ts";
import adminChecker from "../middlewares/admin.checker.ts";

const categoryRouter = Router();

categoryRouter.get("/get_all_categories",  getAllCategories as RequestHandler);
categoryRouter.get("/get_one_category/:id", getOneCategory as RequestHandler);
categoryRouter.post("/add_category",adminChecker, addCategory as RequestHandler);
categoryRouter.put("/update_category/:id",adminChecker, updateCategory as RequestHandler);
categoryRouter.delete("/delete_category/:id", adminChecker, deleteCategory as RequestHandler);
categoryRouter.get("/:id/products", getProductsByCategory);



export default categoryRouter;