import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import carouselRouter from "./router/carousel.routes.ts";
import cookieParser from "cookie-parser";
import categoryRouter from "./router/category.routes.ts";
import authRouter from "./router/auth.routes.ts";
import productRouter from "./router/product.routes.ts";
import WishlistRouter from "./router/wishlist.routes.ts";

 

dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());
const PORT = process.env.PORT || 3000; 
app.use(cookieParser());

//router
app.use(authRouter)
app.use(carouselRouter);
app.use(categoryRouter);
app.use(productRouter);
app.use(WishlistRouter)


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

