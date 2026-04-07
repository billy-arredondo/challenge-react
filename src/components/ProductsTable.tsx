import { useContext } from "react";
import type { Product } from "../interfaces";
import Context from "../Context/AppContext";
import ProductsTableEmpty from "./ProductsTableEmpty";
import ProductsTableLayout from "./ProductsTableLayout";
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
      <ProductsTableLayout>
        <ProductsTableEmpty />
      </ProductsTableLayout>
    );
  }

  return (
    <ProductsTableLayout>
      <ProductsTableWithData
        products={products}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />
    </ProductsTableLayout>
  );
}

export default ProductsTable;
