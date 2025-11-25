import { Router } from "express";
import ProductManager from "../productManager.js";

const router = Router();
const manager = new ProductManager("./src/products.json");

// GET ALL
router.get("/", async (req, res) => {
    const products = await manager.getProducts();
    res.json(products);
});

// GET BY ID
router.get("/:pid", async (req, res) => {
    const product = await manager.getProductById(req.params.pid);
    if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(product);
});

// POST PRODUCTO
router.post("/", async (req, res) => {
    try {
        const newProduct = await manager.addProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// PUT UPDATE
router.put("/:pid", async (req, res) => {
    const updated = await manager.updateProduct(req.params.pid, req.body);
    if (!updated) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(updated);
});

// DELETE
router.delete("/:pid", async (req, res) => {
    await manager.deleteProduct(req.params.pid);
    res.json({ message: "Producto eliminado" });
});

export default router;
