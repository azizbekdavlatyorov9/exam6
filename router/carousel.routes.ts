import { type RequestHandler, Router } from "express";
import { addCarousel, deleteCarousel, getAllCarousels, getOneCarousel, updateCarousel } from "../controller/carousel.controller.ts";

const carouselRouter = Router();

carouselRouter.get("/get_all_carousels",  getAllCarousels as RequestHandler);
carouselRouter.get("/get_one_carousel/:id", getOneCarousel as RequestHandler);
carouselRouter.post("/add_carousel", addCarousel as RequestHandler);
carouselRouter.put("/update_carousel/:id", updateCarousel as RequestHandler);
carouselRouter.delete("/delete_carousel/:id", deleteCarousel as RequestHandler);

export default carouselRouter;