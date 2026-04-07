import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

type ProductsActionsProps = {
  onCreateClick: () => void;
};

function ProductsActions({ onCreateClick }: ProductsActionsProps) {
  return (
    <Box sx={{ width: "100%", maxWidth: 900, mx: "auto", mt: 4, px: 2 }}>
      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" startIcon={<FilterListIcon />}>
          Filter
        </Button>
        <Button variant="contained" startIcon={<AddIcon />} onClick={onCreateClick}>
          Create Product
        </Button>
      </Stack>
    </Box>
  );
}

export default ProductsActions;
