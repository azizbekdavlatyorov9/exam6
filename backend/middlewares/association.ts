import { Auth } from "../model/auth.model.ts";
import { Cart } from "../model/card.model.ts";
import { Product } from "../model/product.model.ts";
import { Category } from "../model/category.model.ts";

Auth.hasMany(Cart, {
  foreignKey: "userId",
});

Cart.belongsTo(Auth, {
  foreignKey: "userId",
});

Product.hasMany(Cart, {
  foreignKey: "productId",
});

Cart.belongsTo(Product, {
  foreignKey: "productId",
});

Product.belongsTo(Category,{
    foreignKey:"categoryId"
})

Category.hasMany(Product,{
    foreignKey:"categoryId"
})