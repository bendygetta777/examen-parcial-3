import { Router } from "express";
import { ProductController } from "../controllers/products.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { createProductValidator, productIdValidator, updateProductValidator } from "../validators/product.ts";
import { validate } from "../middlewares/validateData.ts";
import { BrandController } from "../controllers/brand.controller.ts";
import { createBrandValidator, BrandIdValidator, updateBrandValidator } from "../validators/brand.ts";

export class ProductRoutes {
    static get router(): Router {
        const router = Router();
        const productController = new ProductController();

        router.get('/', paginationValidator, validate, productController.getProducts);
        router.get('/:id', productIdValidator, validate, productController.getProductById);
        router.post('/', createProductValidator, validate, productController.createProduct);
        router.put('/:id', productIdValidator, updateProductValidator, validate, productController.updateProductById);
        router.delete('/:id', productIdValidator, validate, productController.deleteProductById);

        return router;
    }
}

export class BrandRoutes {
    static get router(): Router {
        const router = Router();
        const brandController = new BrandController();

        router.get('/', paginationValidator, validate, BrandController.getBrand);
        router.get('/:id', BrandIdValidator, validate, BrandController.getBrandById);
        router.post('/', createBrandValidator, validate, BrandController.createBrand);
        router.put('/:id', BrandIdValidator, updateProductValidator, validate, BrandController.updateBrandById);
        router.delete('/:id', BrandIdValidator, validate, BrandController.deleteBrandById);

        return router;
    }
}