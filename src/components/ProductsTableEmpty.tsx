import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import ProductsTableHeader from "./ProductsTableHeader";

function ProductsTableEmpty() {
  return (
    <TableContainer>
      <Table aria-label="products table">
        <ProductsTableHeader />
        <TableBody>
          <TableRow>
            <TableCell colSpan={5} align="center">
              No products added yet.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ProductsTableEmpty;
