import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Router } from "express";
import { authenticateToken } from "../middleware/authentication.js";
import {
  addProduct,
  deleteProduct,
  getMyProducts,
  getProductById,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";

const uploadsDirectory = fileURLToPath(new URL("../uploads/", import.meta.url));
mkdirSync(uploadsDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadsDirectory,
  filename: (req, file, callback) => {
    callback(null, `${Date.now()}-${randomUUID()}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      callback(new Error("Only image files are allowed"));
      return;
    }
    callback(null, true);
  },
});

const router = Router();

router.get("/", getProducts);
router.get("/mine", authenticateToken, getMyProducts);
router.get("/:id", getProductById);
router.post("/", authenticateToken, upload.array("productImages", 10), addProduct);
router.put("/:id", authenticateToken, upload.array("productImages", 10), updateProduct);
router.delete("/:id", authenticateToken, deleteProduct);

export default router;
