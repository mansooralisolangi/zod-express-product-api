

import { Router } from "express";
import {
  createproduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,

} from "../controllers/productController";

const router = Router();

router.post("/create", createproduct);
router.get("/allproducts", getProducts);
router.get("/oneproduct/:id", getProductById);        
router.put("/updateproduct/:id", updateProduct); 
router.delete("/deleteproduct/:id", deleteProduct); 

export default router;