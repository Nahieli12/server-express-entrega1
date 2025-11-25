import { Router } from "express";
import CartManager from "../cartManager.js";

const router = Router();
const manager = new CartManager("./src/carts.json");

// CREAR CARRITO
router.post("/", async (req, res) => {
    const cart = await manager.createCart();
    res.status(201).json(cart);
});

// OBTENER CARRITO
router.get("/:cid", async (req, res) => {
    const cart = await manager.getCartById(req.params.cid);
    if (!cart) {
        return res.status(404).json({ error: "Carrito no encontrado" });
    }
    res.json(cart.products);
});

// AGREGAR PRODUCTO A CARRITO
router.post("/:cid/product/:pid", async (req, res) => {
    const updated = await manager.addProductToCart(req.params.cid, req.params.pid);
    if (!updated) {
        return res.status(404).json({ error: "Carrito no encontrado" });
    }
    res.json(updated);
});

export default router;
