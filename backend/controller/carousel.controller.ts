import express from "express";
import type { NextFunction, Request, Response } from "express";
import { Carousel } from "../model/carousel.model.ts";
import type { CarouselDTO } from "../dto/carousel.dto.ts";

Carousel.sync({ force: false});

export const addCarousel = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, description, image } = req.body as CarouselDTO;

    await Carousel.create({
      title,
      description,
      image,
    });

    res.status(201).json({
      message: "Added New Carousel",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllCarousels = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const carousels = await Carousel.findAll();

    res.status(200).json(carousels);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getOneCarousel = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const foundedCarousel = await Carousel.findByPk(id as string, {
      raw: true,
    });

    if (!foundedCarousel) {
      return res.status(404).json({
        message: "Carousel Not Found",
      });
    }

    res.status(200).json(foundedCarousel);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCarousel = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { title, description, image } = req.body as Partial<CarouselDTO>;

    const foundedCarousel = await Carousel.findByPk(id as string, {
      raw: true,
    });

    if (!foundedCarousel) {
      return res.status(404).json({
        message: "Carousel Not Found",
      });
    }
    await Carousel.update(
      {
        title,
        description,
        image,
      },
      {
        where: { id },
      },
    );

    res.status(200).json({
      message: "Updated Carousel",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCarousel = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const foundedCarousel = await Carousel.findByPk(id as string, {
      raw: true,
    });

    if (!foundedCarousel) {
      return res.status(404).json({
        message: "Carousel Not Found",
      });
    }

    await Carousel.destroy({
      where: { id },
    });

    res.status(200).json({
      message: "Deleted Carousel",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};
