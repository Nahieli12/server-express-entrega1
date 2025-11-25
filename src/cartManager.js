import fs from "fs/promises";
import crypto from "crypto";

export default class CartManager {
    constructor(pathFile) {
        this.pathFile = pathFile;
    }

    async getCarts() {
        const data = await fs.readFile(this.pathFile, "utf-8");
        return JSON.parse(data);
    }

    async getCartById(id) {
        const carts = await this.getCarts();
        return carts.find(c => c.id === id);
    }

    generateId() {
        return crypto.randomUUID();
    }

    async createCart() {
        const carts = await this.getCarts();

        const newCart = {
            id: this.generateId(),
            products: []
        };

        carts.push(newCart);
        await fs.writeFile(this.pathFile, JSON.stringify(carts, null, 2));

        return newCart;
    }

    async addProductToCart(cid, pid) {
        const carts = await this.getCarts();
        const cart = carts.find(c => c.id === cid);

        if (!cart) return null;

        const productInCart = cart.products.find(p => p.product === pid);

        if (productInCart) {
            productInCart.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await fs.writeFile(this.pathFile, JSON.stringify(carts, null, 2));
        return cart;
    }
}
