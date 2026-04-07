import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { red } from "@mui/material/colors";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import type { SyntheticEvent } from "react";
import type { Product } from "../interfaces";

type ProductEditDialogProps = {
  open: boolean;
  product: Product | null;
  title: string;
  onClose: () => void;
  onSave: (product: Product) => void;
  onDelete?: (id: Product["id"]) => void;
  onProductChange: (product: Product) => void;
};

function ProductEditDialog({
  open,
  product,
  title,
  onClose,
  onSave,
  onDelete,
  onProductChange,
}: ProductEditDialogProps) {
  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!product) {
      return;
    }

    onSave(product);
  };

  const handleDescriptionChange = (value: string) => {
    if (!product) {
      return;
    }

    onProductChange({
      ...product,
      description: value,
    });
  };

  const handlePriceChange = (value: string) => {
    if (!product) {
      return;
    }

    const parsedValue = Number(value);
    const nextPrice = Number.isNaN(parsedValue) ? 0 : parsedValue;

    onProductChange({
      ...product,
      XRP: {
        ...product.XRP,
        price: nextPrice,
      },
    });
  };

  const handleQuantityChange = (value: string) => {
    if (!product) {
      return;
    }

    const parsedValue = Number(value);
    const nextQuantity = Number.isNaN(parsedValue) ? 0 : parsedValue;

    onProductChange({
      ...product,
      XRP: {
        ...product.XRP,
        quantity: nextQuantity,
      },
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Description"
              value={product?.description ?? ""}
              onChange={(event) => handleDescriptionChange(event.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Price"
              type="number"
              value={product?.XRP.price ?? 0}
              onChange={(event) => handlePriceChange(event.target.value)}
              fullWidth
              required
              slotProps={{ htmlInput: { step: "0.01", min: 0 } }}
            />
            <TextField
              label="Quantity"
              type="number"
              value={product?.XRP.quantity ?? 0}
              onChange={(event) => handleQuantityChange(event.target.value)}
              fullWidth
              required
              slotProps={{ htmlInput: { step: "1", min: 0 } }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          {onDelete && (
            <Button
              color="error"
              sx={{ mr: "auto", color: red[400] }}
              onClick={() => product && onDelete(product.id)}
            >
              Delete
            </Button>
          )}
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Save
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default ProductEditDialog;
