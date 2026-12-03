import {
  getAllProducts,
  getProductById,
  saveProduct,
  deleteProduct,
} from "../services/products.service.js";
import { createProductModel } from "../models/product.model.js";

export const getProducts = async (req, res) => {
  const products = await getAllProducts();

  res.json(products);
};

export const getProduct = async (req, res) => {
  const id = req.params.id;

  const product = await getProductById(id);
  if (!product) {
    return res.status(404).json({
      mensaje: "Producto no encontrado",
    });
  }
  res.json(product);
};

export const createProduct = async (req, res) => {
  try {
    const product = createProductModel(req.body);

    const id = await saveProduct(product);
  
    return res.status(201).json({
      mensaje: "Producto agregado",
      id: id,
    });
  } catch (error){
    res.status(400).json({
      mensaje: error.message
    })
  }
};

export const removeProduct = async (req, res) => {
  const id = req.params.id;
  const respuesta = await deleteProduct(id);
  if (!respuesta) {
    return res.status(404).json({
      mensaje: "Producto no encontrado",
    });
  }
  return res.status(200).json({
    mensaje: "Producto eliminado con éxito",
  });
};
