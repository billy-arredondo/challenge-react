import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import type { Product } from "../interfaces";

type ProductsTableBodyProps = {
  products: Product[];
  onEdit: (product: Product) => void;
};

function ProductsTableBody({ products, onEdit }: ProductsTableBodyProps) {
  return (
    <TableBody>
      {products.map((product) => (
        <TableRow
          key={product.id}
          hover
          sx={{ cursor: "pointer" }}
          onClick={() => onEdit(product)}
        >
          <TableCell>{product.id}</TableCell>
          <TableCell>{product.description}</TableCell>
          <TableCell align="right">{product.XRP.price}</TableCell>
          <TableCell align="right">{product.XRP.quantity}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
}

export default ProductsTableBody;
