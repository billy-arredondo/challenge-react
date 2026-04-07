import Context from "./Context/AppContext";
import useProduct from "./hooks/useProduct";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import ProductsActions from "./components/ProductsActions";
import ProductsTable from "./components/ProductsTable";
import ProductsTableLayout from "./components/ProductsTableLayout";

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
        <ProductsTableLayout>
          <ProductsActions />
          <Box sx={{ mt: 4 }}>
            <ProductsTable />
          </Box>
        </ProductsTableLayout>
      </Context.Provider>
    </ThemeProvider>
  );
}

export default App
