import type { Request, Response } from "express";
import { Wishlist } from "../model/wishlist.model.ts";
import { Product } from "../model/product.model.ts";

Wishlist.sync({ force: false });

export const addWishlist = async (
  req: Request,
  res: Response,
) => {
  try {
    const { productId } = req.body;

    const userId = req.user.id;

    const founded = await Wishlist.findOne({
      where: {
        userId,
        productId,
      },
    });

    if (founded) {
      return res.status(400).json({
        message: "Already added",
      });
    }

    await Wishlist.create({
      userId,
      productId,
    });

    res.status(201).json({
      message: "Added to wishlist",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getWishlist = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await Wishlist.findAll({
      where: {
        userId: req.user.id,
      },
      include: [
        {
          model: Product,
        },
      ],
    });

    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteWishlist = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const founded = await Wishlist.findByPk(id);

    if (!founded) {
      return res.status(404).json({
        message: "Wishlist not found",
      });
    }

    await founded.destroy();

    res.status(200).json({
      message: "Deleted",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const clearWishlist = async (
  req: Request,
  res: Response
) => {
  try {
    await Wishlist.destroy({
      where: {
        userId: req.user.id,
      },
    });

    res.status(200).json({
      message: "Wishlist cleared",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};