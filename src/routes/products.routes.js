import { Router } from "express";
import { getProducts, getProduct, postProduct, deleteProductById} from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct);

router.post("/create", verifyToken, postProduct);
router.delete("/:id", verifyToken, deleteProductById);

export default router;