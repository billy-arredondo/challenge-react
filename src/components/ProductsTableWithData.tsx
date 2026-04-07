import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import type { Product } from "../interfaces";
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
  return (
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
                    onClick={() => onEdit(product.id, product)}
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
  );
}

export default ProductsTableWithData;
