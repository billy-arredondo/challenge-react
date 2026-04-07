import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { red } from "@mui/material/colors";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useEffect, useState, type SyntheticEvent } from "react";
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
  const [priceInput, setPriceInput] = useState("0");
  const [quantityInput, setQuantityInput] = useState("0");

  useEffect(() => {
    setPriceInput(String(product?.XRP.price ?? 0));
    setQuantityInput(String(product?.XRP.quantity ?? 0));
  }, [product]);

  const parseNonNegativeNumber = (value: string) => {
    const parsedValue = Number(value);

    if (Number.isNaN(parsedValue) || parsedValue < 0) {
      return 0;
    }

    return parsedValue;
  };

  const commitPrice = () => {
    if (!product) {
      return product;
    }

    const nextPrice = parseNonNegativeNumber(priceInput);
    const nextProduct = {
      ...product,
      XRP: {
        ...product.XRP,
        price: nextPrice,
      },
    };

    setPriceInput(String(nextPrice));
    onProductChange(nextProduct);

    return nextProduct;
  };

  const commitQuantity = () => {
    if (!product) {
      return product;
    }

    const nextQuantity = parseNonNegativeNumber(quantityInput);
    const nextProduct = {
      ...product,
      XRP: {
        ...product.XRP,
        quantity: nextQuantity,
      },
    };

    setQuantityInput(String(nextQuantity));
    onProductChange(nextProduct);

    return nextProduct;
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!product) {
      return;
    }

    const productWithPrice = commitPrice();

    if (!productWithPrice) {
      return;
    }

    const nextQuantity = parseNonNegativeNumber(quantityInput);
    const nextProduct = {
      ...productWithPrice,
      XRP: {
        ...productWithPrice.XRP,
        quantity: nextQuantity,
      },
    };

    setQuantityInput(String(nextQuantity));
    onProductChange(nextProduct);
    onSave(nextProduct);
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
              value={priceInput}
              onChange={(event) => setPriceInput(event.target.value)}
              onBlur={commitPrice}
              fullWidth
              required
              slotProps={{ htmlInput: { step: "0.01", min: 0 } }}
            />
            <TextField
              label="Quantity"
              type="number"
              value={quantityInput}
              onChange={(event) => setQuantityInput(event.target.value)}
              onBlur={commitQuantity}
              fullWidth
              required
              slotProps={{ htmlInput: { step: "1", min: 0 } }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ mx: 2 }}>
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
