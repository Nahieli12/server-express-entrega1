import fs from "fs/promises";
import crypto from "crypto";

export default class ProductManager {
    constructor(pathFile) {
        this.pathFile = pathFile;
    }

    async getProducts() {
        const data = await fs.readFile(this.pathFile, "utf-8");
        return JSON.parse(data);
    }

    async getProductById(id) {
        const products = await this.getProducts();
        return products.find(p => p.id === id);
    }

    generateId() {
        return crypto.randomUUID();
    }

    async addProduct(product) {
        const products = await this.getProducts();

        const requiredFields = [
            "title", "description", "price",
            "code", "stock", "category"
        ];

        for (const field of requiredFields) {
            if (!product[field]) {
                throw new Error(`El campo ${field} es obligatorio.`);
            }
        }

        const newProduct = {
            id: this.generateId(),
            status: true,
            thumbnails: [],
            ...product
        };

        products.push(newProduct);
        await fs.writeFile(this.pathFile, JSON.stringify(products, null, 2));

        return newProduct;
    }

    async updateProduct(id, updatedData) {
        const products = await this.getProducts();
        const idx = products.findIndex(p => p.id === id);

        if (idx === -1) return null;

        // No permitir actualizar el id
        delete updatedData.id;

        products[idx] = { ...products[idx], ...updatedData };

        await fs.writeFile(this.pathFile, JSON.stringify(products, null, 2));
        return products[idx];
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const filtered = products.filter(p => p.id !== id);

        await fs.writeFile(this.pathFile, JSON.stringify(filtered, null, 2));
        return filtered;
    }
}
