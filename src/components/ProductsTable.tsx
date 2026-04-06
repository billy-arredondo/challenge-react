import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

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

  const handleEditProduct = (product: Product) => {
    editProduct(product.id, {
      description: `${product.description} (edited)`,
      XRP: { ...product.XRP },
    });
  };

  const handleDeleteProduct = (id: number) => {
    removeProduct(id);
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 900, mx: "auto", mt: 6, px: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Products
      </Typography>

      {products.length === 0 ? (
        <ProductsTableEmpty />
      ) : (
        <ProductsTableWithData
          products={products}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      )}
    </Box>
  );
}

export default ProductsTable;
