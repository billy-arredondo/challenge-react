import { useEffect, useState } from "react";
import type { Product } from "../interfaces";
import { getProducts } from "../services/productsApi";

type ProductInput = Omit<Product, "id">;

function useProduct() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let isMounted = true;

    getProducts().then((data) => {
      if (isMounted) {
        setProducts(data);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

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
