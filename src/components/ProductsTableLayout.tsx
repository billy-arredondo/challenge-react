import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

type ProductsTableLayoutProps = {
  children: ReactNode;
};

function ProductsTableLayout({ children }: ProductsTableLayoutProps) {
  return (
    <Box sx={{ width: "100%", maxWidth: 900, mx: "auto", mt: 6, px: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Products
      </Typography>
      {children}
    </Box>
  );
}

export default ProductsTableLayout;
