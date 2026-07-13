import { type RequestHandler, Router } from "express";
import { addCarousel, deleteCarousel, getAllCarousels, getOneCarousel, updateCarousel } from "../controller/carousel.controller.ts";
import adminChecker from "../middlewares/admin.checker.ts";

const carouselRouter = Router();

carouselRouter.get("/get_all_carousels",   getAllCarousels as RequestHandler);
carouselRouter.get("/get_one_carousel/:id", getOneCarousel as RequestHandler);
carouselRouter.post("/add_carousel", adminChecker, addCarousel as RequestHandler);
carouselRouter.put("/update_carousel/:id", adminChecker, updateCarousel as RequestHandler);
carouselRouter.delete("/delete_carousel/:id", adminChecker,  deleteCarousel as RequestHandler);

export default carouselRouter;