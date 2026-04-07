import Table from "@mui/material/Table";
import TableContainer from "@mui/material/TableContainer";
import { useState } from "react";
import type { Product } from "../interfaces";
import ProductEditDialog from "./ProductEditDialog";
import ProductsTableBody from "./ProductsTableBody";
import ProductsTableHeader from "./ProductsTableHeader";

type ProductsTableWithDataProps = {
  products: Product[];
  onEdit: (id: Product["id"], product: Product) => void;
  onDelete: (id: Product["id"]) => void;
};

function ProductsTableWithData({
  products,
  onEdit,
  onDelete,
}: ProductsTableWithDataProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleOpenEditDialog = (product: Product) => {
    setEditingProduct({
      ...product,
      XRP: { ...product.XRP },
    });
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingProduct(null);
  };

  const handleSaveEditDialog = (product: Product) => {
    onEdit(product.id, product);
    handleCloseEditDialog();
  };

  const handleDeleteFromDialog = (id: Product["id"]) => {
    onDelete(id);
    handleCloseEditDialog();
  };

  const handleEditingProductChange = (product: Product) => {
    setEditingProduct(product);
  };

  return (
    <>
      <TableContainer>
        <Table aria-label="products table">
          <ProductsTableHeader />
          <ProductsTableBody
            products={products}
            onEdit={handleOpenEditDialog}
          />
        </Table>
      </TableContainer>

      <ProductEditDialog
        title={editingProduct ? `ID (${editingProduct.id})` : "Edit product"}
        open={isEditDialogOpen}
        product={editingProduct}
        onClose={handleCloseEditDialog}
        onSave={handleSaveEditDialog}
        onDelete={handleDeleteFromDialog}
        onProductChange={handleEditingProductChange}
      />
    </>
  );
}

export default ProductsTableWithData;
