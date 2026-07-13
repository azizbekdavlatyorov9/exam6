import { Router } from "express";
import { addCart, clearCart, deleteCart, getCart, updateCart } from "../controller/card.controller.ts";
import { authorization } from "../middlewares/authorization.ts";


const cardRouter = Router();

cardRouter.post("/add_card", authorization, addCart);
cardRouter.get("/get_card", authorization, getCart)
cardRouter.put("/update_card/:id", authorization, updateCart);
cardRouter.delete("/delete_card/:id", authorization, deleteCart);
cardRouter.delete("/clear_card", authorization, clearCart);

export default cardRouter;