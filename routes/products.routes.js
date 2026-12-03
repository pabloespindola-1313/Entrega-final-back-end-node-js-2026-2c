import { Router } from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  removeProduct,
} from "../controllers/products.controller.js";

const router = Router();

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post("/create", createProduct);

router.delete("/:id", removeProduct);

export default router;
