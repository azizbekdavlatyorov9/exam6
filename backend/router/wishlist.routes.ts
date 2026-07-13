import {Router} from "express";
import { authorization } from "../middlewares/authorization.ts";
import { addWishlist, clearWishlist, deleteWishlist, getWishlist } from "../controller/wishlist.controller.ts";


const WishlistRouter = Router();

WishlistRouter.post("/add_wishlist", authorization, addWishlist);
WishlistRouter.get("/get_wishlist", authorization, getWishlist);
WishlistRouter.delete("/delete_wishlist/:id", authorization, deleteWishlist);
WishlistRouter.delete("/clear_wishlist", authorization, clearWishlist);

export default WishlistRouter;