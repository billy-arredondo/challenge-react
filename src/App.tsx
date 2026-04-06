import Context from "./Context/AppContext";
import useProduct from "./hooks/useProduct";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

function App() {
  const { products, addProduct, editProduct, removeProduct } = useProduct();

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Context.Provider value={{ products, addProduct, editProduct, removeProduct }}>
        <Box sx={{ width: "100%", maxWidth: 900, mx: "auto", mt: 6, px: 2 }}>
          <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
            Products
          </Typography>

          <TableContainer component={Paper}>
            <Table aria-label="products table">
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell align="right">XRP Price</TableCell>
                  <TableCell align="right">XRP Quantity</TableCell>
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
                  products.map((product) => (
                    <TableRow key={product.id} hover>
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.description}</TableCell>
                      <TableCell align="right">{product.XRP.price}</TableCell>
                      <TableCell align="right">{product.XRP.quantity}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Context.Provider>
    </ThemeProvider>
  );
}

export default App
