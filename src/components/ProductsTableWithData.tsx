import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import { useState } from "react";
import type { Product } from "../interfaces";
import ProductEditDialog from "./ProductEditDialog";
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

  const handleEditingProductChange = (product: Product) => {
    setEditingProduct(product);
  };

  return (
    <>
      <TableContainer>
        <Table aria-label="products table">
          <ProductsTableHeader />
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} hover>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.description}</TableCell>
                <TableCell align="right">{product.XRP.price} EUR</TableCell>
                <TableCell align="right">{product.XRP.quantity}</TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <IconButton
                      size="small"
                      color="primary"
                      aria-label={`Edit product ${product.id}`}
                      onClick={() => handleOpenEditDialog(product)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      aria-label={`Delete product ${product.id}`}
                      onClick={() => onDelete(product.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ProductEditDialog
        open={isEditDialogOpen}
        product={editingProduct}
        onClose={handleCloseEditDialog}
        onSave={handleSaveEditDialog}
        onProductChange={handleEditingProductChange}
      />
    </>
  );
}

export default ProductsTableWithData;
