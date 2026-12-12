
import  type { Request, Response } from "express";
import { Brand } from "../models/index.ts";

export class BrandController {
  public async getBrand(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      const offset = (page - 1) * limit;
      const brand = await Brand.findAll({ limit, offset });

      res.status(200).json({
        data: brand,
        page,
        limit,
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getBrandById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const brand = await Brand.findByPk(id);
      if (!brand) {
        return res.status(404).json({ message: "brand not found" });
      }
      res.status(200).json(brand);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const brand = await Brand.create(req.body);
      res.status(201).json({ message: "brand created", brand });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async updateBrandById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const brand = await Brand.findByPk(id);
      if (!brand) {
        return res.status(404).json({ message: "brand not found" });
      }

      brand.set(req.body);
      await brand.save();
      res.status(200).json({ message: "brand updated", brand });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async deleteBrandById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const brand = await Brand.findByPk(id);
      if (!brand) {
        return res.status(404).json({ message: "brand not found" });
      }

      Brand.isActive = false;
      await brand.save();
      res.status(200).json({ message: "brand deleted" });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}
