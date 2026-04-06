import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useContext } from "react";
import type { Product } from "../interfaces";
import Context from "../Context/AppContext";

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

      <TableContainer>
        <Table aria-label="products table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Quantity</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No products added yet.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id} hover>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.description}</TableCell>
                  <TableCell align="right">{product.XRP.price} €</TableCell>
                  <TableCell align="right">{product.XRP.quantity}</TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <IconButton
                        size="small"
                        color="primary"
                        aria-label={`Edit product ${product.id}`}
                        onClick={() => handleEditProduct(product)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={`Delete product ${product.id}`}
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default ProductsTable;
