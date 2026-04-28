import express from "express";
import { createproduct, getproduct,updateproduct,deleteproduct }from "../Controllers/productController.js";
const router = express.Router();

router.post("/product", createproduct);
router.get("/product", getproduct);
router.put("/product/:id", updateproduct);
router.delete("/product/:id",deleteproduct);

export default  router;
