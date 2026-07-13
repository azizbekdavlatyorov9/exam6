import { Request, Response, NextFunction } from "express";
import { Cart } from "../model/card.model.ts";
import { Product } from "../model/product.model.ts";
import { CartDTO } from "../dto/card.dto.ts";

export const addCart = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId, quantity } = req.body as CartDTO;

    const founded = await Cart.findOne({
      where: {
        userId: req.user.id,
        productId,
      },
    });

    if (founded) {
      await Cart.update(
        {
          quantity: founded.getDataValue("quantity") + quantity,
        },
        {
          where: {
            id: founded.getDataValue("id"),
          },
        }
      );

      return res.status(200).json({
        message: "Quantity updated",
      });
    }

    await Cart.create({
      userId: req.user.id,
      productId,
      quantity,
    });

    res.status(201).json({
      message: "Product added to cart",
    });
  } catch (error: any) {
    next(error);
  }
};

export const getCart = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await Cart.findAll({
      where: {
        userId: req.user.id,
      },
      include: [Product],
    });

    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCart = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    await Cart.update(
      { quantity },
      {
        where: {
          id,
        },
      }
    );

    res.status(200).json({
      message: "Updated",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCart = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    await Cart.destroy({
      where: {
        id,
      },
    });

    res.status(200).json({
      message: "Deleted",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const clearCart = async (
  req: Request,
  res: Response
) => {
  try {
    await Cart.destroy({
      where: {
        userId: req.user.id,
      },
    });

    res.status(200).json({
      message: "Cart cleared",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};