import type { Request, Response, NextFunction } from "express";
import { Category } from "../model/category.model.ts";
import { Product } from "../model/product.model.ts";

Category.sync({ force: false });

export const getAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await Category.findAll({
      where: {
        leftAt: null,
      },
      include: [
        {
          model: Product,
          as: "products",
        },
      ],
    });

    res.status(200).json(categories);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getOneCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
  const id = Number(req.params.id);

    const foundedCategory = await Category.findByPk(id, {
      include: [
        {
          model: Product,
          as: "products",
        },
      ],
    });

    if (!foundedCategory) {
      return res.status(404).json({
        message: "Category Not Found",
      });
    }

    res.status(200).json(foundedCategory);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Kategoriyaga tegishli mahsulotlar
export const getProductsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const products = await Product.findAll({
      where: {
        categoryId: id,
        leftAt: null,
      },
    });

    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const addCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name } = req.body;

    const image = req.file ? `/images/${req.file.filename}` : "";

    await Category.create({
      name,
      image,
    });

    res.status(201).json({
      message: "Added New Category",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const foundedCategory = await Category.findByPk(id);

    if (!foundedCategory) {
      return res.status(404).json({
        message: "Category Not Found",
      });
    }

    const image = req.file
      ? `/images/${req.file.filename}`
      : foundedCategory.getDataValue("image");

    await Category.update(
      {
        name: req.body.name,
        image,
      },
      {
        where: { id },
      },
    );

    res.status(200).json({
      message: "Updated Category",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
   const id = Number(req.params.id);

    const foundedCategory = await Category.findByPk(id);

    if (!foundedCategory) {
      return res.status(404).json({
        message: "Category Not Found",
      });
    }

    await Category.update(
      {
        leftAt: new Date(),
      },
      {
        where: { id },
      },
    );

    res.status(200).json({
      message: "Deleted Category",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};
