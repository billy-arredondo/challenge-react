import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import type { Product } from "../interfaces";

type ProductsTableProps = {
  products: Product[];
};

function ProductsTable({ products }: ProductsTableProps) {
  return (
    <Box sx={{ width: "100%", maxWidth: 900, mx: "auto", mt: 6, px: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Products
      </Typography>

      <TableContainer component={Table}>
        <Table aria-label="products table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Quantity</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No products added yet.
                </TableCell>
              </TableRow>
            ) : (
              products.map(({ id, description, XRP }) => (
                <TableRow key={id} hover>
                  <TableCell>{id}</TableCell>
                  <TableCell>{description}</TableCell>
                  <TableCell align="right">{XRP.price} €</TableCell>
                  <TableCell align="right">{XRP.quantity}</TableCell>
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
