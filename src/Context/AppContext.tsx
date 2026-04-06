import { createContext } from "react";
import type { Product } from "../interfaces";

export type ContextType = {
    products: Product[];
    addProduct: (product: Omit<Product, "id">) => void;
    editProduct: (id: number, updatedProduct: Omit<Product, "id">) => void;
    removeProduct: (id: number) => void;
};

const Context = createContext<ContextType | null>(null);

export default Context;
