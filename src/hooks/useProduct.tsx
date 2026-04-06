import { useState } from "react";
import type { Product } from "../interfaces";

type ProductInput = Omit<Product, "id">;

function useProduct() {
	const [products, setProducts] = useState<Product[]>([]);

	const addProduct = (product: ProductInput) => {
		setProducts((prevProducts) => {
			const nextId = prevProducts.length
				? Math.max(...prevProducts.map((item) => item.id)) + 1
				: 1;

			return [...prevProducts, { id: nextId, ...product }];
		});
	};

	const editProduct = (id: number, updatedProduct: ProductInput) => {
		setProducts((prevProducts) =>
			prevProducts.map((product) =>
				product.id === id ? { id, ...updatedProduct } : product
			)
		);
	};

	const removeProduct = (id: number) => {
		setProducts((prevProducts) =>
			prevProducts.filter((product) => product.id !== id)
		);
	};

	return {
		products,
		addProduct,
		editProduct,
		removeProduct,
	};
}

export default useProduct;
