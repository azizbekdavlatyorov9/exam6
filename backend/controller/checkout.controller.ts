import { Request, Response } from "express";
import { Checkout } from "../model/checkout.model.ts";
import { Cart } from "../model/card.model.ts";

Checkout.sync({ force: false });

export const createCheckout = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      firstName,
      companyName,
      address,
      apartment,
      city,
      phone,
      email,
      paymentMethod,
      totalPrice,
    } = req.body;

    await Checkout.create({
      userId: req.user.id,
      firstName,
      companyName,
      address,
      apartment,
      city,
      phone,
      email,
      paymentMethod,
      totalPrice,
    });

    await Cart.destroy({
      where: {
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Order placed successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};