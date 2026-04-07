import Box from "@mui/material/Box";
import { useContext, useState } from "react";
import type { Product } from "../interfaces";
import Context from "../Context/AppContext";
import ProductEditDialog from "./ProductEditDialog";
import ProductsActions from "./ProductsActions";
import ProductsTableEmpty from "./ProductsTableEmpty";
import ProductsTableWithData from "./ProductsTableWithData";

const BLANK_PRODUCT: Product = { id: 0, description: "", XRP: { price: 0, quantity: 0 } };

function ProductsTable() {
  const appContext = useContext(Context);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Product>(BLANK_PRODUCT);

  if (!appContext) {
    return null;
  }

  const { products, addProduct, editProduct, removeProduct } = appContext;

  const handleOpenCreateDialog = () => {
    setNewProduct(BLANK_PRODUCT);
    setIsCreateDialogOpen(true);
  };

  const handleCloseCreateDialog = () => {
    setIsCreateDialogOpen(false);
  };

  const handleSaveCreateDialog = (product: Product) => {
    addProduct({ description: product.description, XRP: { ...product.XRP } });
    handleCloseCreateDialog();
  };

  const handleEditProduct = (id: Product["id"], product: Product) => {
    editProduct(id, {
      description: product.description,
      XRP: { ...product.XRP },
    });
  };

  const handleDeleteProduct = (id: Product["id"]) => {
    removeProduct(id);
  };

  return (
    <>
      <ProductsActions onCreateClick={handleOpenCreateDialog} />
      <Box sx={{ mt: 4 }}>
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
      <ProductEditDialog
        open={isCreateDialogOpen}
        product={newProduct}
        title="Create Product"
        onClose={handleCloseCreateDialog}
        onSave={handleSaveCreateDialog}
        onProductChange={setNewProduct}
      />
    </>
  );
}

export default ProductsTable;
