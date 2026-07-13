import { Router } from "express";
import { createCheckout } from "../controller/checkout.controller.ts";


const checkoutRouter = Router();

checkoutRouter.post("/checkout", createCheckout);

export default checkoutRouter;