import  { type RequestHandler, Router} from "express";
import upload from "../config/multer.ts";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/product.controller.ts";
import adminChecker from "../middlewares/admin.checker.ts";



const productRouter = Router();

productRouter.get("/get_all_products", getAllProducts as RequestHandler);
productRouter.get("/get_one_product/:id", getOneProduct as RequestHandler);
productRouter.post("/add_product", adminChecker, upload.array("images", 10), addProduct as RequestHandler)
productRouter.put("/update_product/:id", upload.array("images", 5), updateProduct as RequestHandler)
productRouter.delete("/delete_product/:id", deleteProduct as RequestHandler)

export default productRouter;