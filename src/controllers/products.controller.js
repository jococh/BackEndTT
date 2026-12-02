import { listProducts, findProduct, addProduct, removeProduct } from "../services/products.service.js";

export const getProducts = async (req, res) => {
    try {
        const products = await listProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener productos" });
    }
};

export const getProduct = async (req, res) => {
    try {
        const product = await findProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener producto" });
    }
};

export const postProduct = async (req, res) => {
    try {
        const { title, price } = req.body ?? {};

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof price !== "number" ||
            price <= 0
        ) {
            return res.status(400).json({
                error: "Título y precio válidos son obligatorios"
            });
        }

        const product = await addProduct(req.body);

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: "Error al crear producto" });
    }
};

export const deleteProductById = async (req, res) => {
    try {
        const product = await removeProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.json({
            message: "Producto eliminado",
            product
        });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar producto" });
    }
};