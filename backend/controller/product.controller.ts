import type { Request, Response, NextFunction } from "express";
import { Product } from "../model/product.model.ts";
import { Category } from "../model/category.model.ts";
import type { ProductDTO } from "../dto/product.dto.ts";

Product.sync({ force: false });

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await Product.findAll({
      where: {
        leftAt: null,
      },
      include: [
        {
          model: Category,
          as: "category",
        },
      ],
    });

    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getOneProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id, {
      include: [
        {
          model: Category,
          attributes: ["id", "title"],
        },
      ],
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const relatedProducts = await Product.findAll({
      where: {
        categoryId: product.getDataValue("categoryId"),
      },
      limit: 4,
    });

    res.status(200).json({
      product,
      relatedProducts,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const addProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      title,
      description,
      price,
      discount,
      stock,
      rating,
      brand,
      categoryId,
    } = req.body as ProductDTO;

    const files = req.files as Express.Multer.File[];

    const images = files
      ? files.map((file) => `/images/${file.filename}`).join(",")
      : "";

    await Product.create({
      title,
      description,
      price,
      discount,
      stock,
      rating,
      brand,
      categoryId,
      images,
    });

    res.status(201).json({
      message: "Added New Product",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const foundedProduct = await Product.findByPk(id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    const files = req.files as Express.Multer.File[];

    const images =
      files && files.length > 0
        ? files.map((file) => `/images/${file.filename}`).join(",")
        : foundedProduct.getDataValue("images");

    await Product.update(
      {
        title: req.body.title,
        description: req.body.description,
        price: req.body.price,
        discount: req.body.discount,
        stock: req.body.stock,
        rating: req.body.rating,
        brand: req.body.brand,
        categoryId: req.body.categoryId,
        images,
      },
      {
        where: {
          id,
        },
      },
    );

    res.status(200).json({
      message: "Updated Product",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const foundedProduct = await Product.findByPk(id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    await Product.update(
      {
        leftAt: new Date(),
      },
      {
        where: {
          id,
        },
      },
    );

    res.status(200).json({
      message: "Deleted Product",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getProductsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categoryId = Number(req.params.id);

    const products = await Product.findAll({
      where: {
        categoryId,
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
