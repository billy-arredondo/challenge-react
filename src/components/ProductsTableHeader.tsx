import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

function ProductsTableHeader() {
  return (
    <TableHead>
      <TableRow>
        <TableCell>ID</TableCell>
        <TableCell>Description</TableCell>
        <TableCell align="right">Price (€)</TableCell>
        <TableCell align="right">Quantity (unit)</TableCell>
      </TableRow>
    </TableHead>
  );
}

export default ProductsTableHeader;
