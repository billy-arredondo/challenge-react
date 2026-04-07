import { useContext } from "react";
import type { Product } from "../interfaces";
import Context from "../Context/AppContext";
import ProductsTableEmpty from "./ProductsTableEmpty";
import ProductsTableWithData from "./ProductsTableWithData";

function ProductsTable() {
  const appContext = useContext(Context);

  if (!appContext) {
    return null;
  }

  const { products, editProduct, removeProduct } = appContext;

  const handleEditProduct = (id: Product["id"], product: Product) => {
    editProduct(id, {
      description: product.description,
      XRP: { ...product.XRP },
    });
  };

  const handleDeleteProduct = (id: Product["id"]) => {
    removeProduct(id);
  };

  if (products.length === 0) {
    return (
      <ProductsTableEmpty />
    );
  }

  return (
    <ProductsTableWithData
      products={products}
      onEdit={handleEditProduct}
      onDelete={handleDeleteProduct}
    />
  );
}

export default ProductsTable;
