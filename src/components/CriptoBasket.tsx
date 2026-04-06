import {
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
} from '@mui/material';
import {
  ShoppingBasket,
  Add,
  Remove,
  AddShoppingCart,
} from '@mui/icons-material';
import React, { useRef } from 'react';
import Context from '../Context/AppContext';

// Do not change the way the components and variables are exported and imported

interface Props {
  basket: {
    [key: string]: {
      price: number;
      quantity: number;
    };
  };
  addQuantity: (key: string) => void;
  removeQuantity: (key: string) => void;
  addOrder?: (order: { [key: string]: { price: number; quantity: number } } & { comment: string }) => void;
}

export default function CryptoBasket({
  basket,
  addQuantity,
  removeQuantity
}: Props) {
  const { addOrder } = React.useContext(Context);
  const [comment, setComment] = React.useState('');

  const basketValues = React.useMemo(() => Object.values(basket), [basket]);

  const sum = React.useMemo(
    () => basketValues.reduce((curr, val) => curr + val.quantity * val.price, 0),
    [basketValues],
  );

  const avgPricePerCoin =
    basketValues.reduce((curr, val) => curr + val.price, 100) /
    basketValues.length;

  const inputRef = useRef(null);

  const order = () => {
    if (Object.keys(basket).every(key => basket[key]?.quantity) && !comment) {
      inputRef.current.blur();
      addOrder({ ...basket, comment });
    } else {
      inputRef.current.focus();
    }
  };

  return (
    <List sx={{ minWidth: 300 }}>
      {Object.keys(basket).map(key => (
        <ListItem key={key}>
          <ListItemIcon>
            <AddShoppingCart />
          </ListItemIcon>
          <BasketListItemText text={key} />
          <Remove onClick={() => removeQuantity(key)} />
          <div data-testid={`quantity-${key}`}>{basket[key]?.quantity}</div>
          <Add onClick={() => addQuantity(key)} />
        </ListItem>
      ))}
      <ListItem>
        <ListItemIcon>
          <ShoppingBasket />
        </ListItemIcon>
        <BasketListItemText text={'Sum'} />
        <div data-testid="basket-sum">{sum}</div>
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <ShoppingBasket />
        </ListItemIcon>
        <BasketListItemText text={'Avg. Price per Coin'} />
        <div data-testid="basket-avg-price-per-coin">
          {avgPricePerCoin.toString()}
        </div>
      </ListItem>
      <ListItem>
        <TextField
          placeholder="Order comment"
          inputProps={{ 'data-testid': 'order-comment-field' }}
          inputRef={inputRef}
          onChange={e => setComment(e.target.value)}
          size="small"
        />
        <Button
          variant="contained"
          size="medium"
          style={{ marginLeft: '20px' }}
          onClick={order}
          data-testid="order-button"
        >
          Order
        </Button>
      </ListItem>
    </List>
  );
}

function BasketListItemText({ text }) {
  return (
    <ListItemText
      primary={text}
      primaryTypographyProps={{ style: { fontSize: '15px' } }}
    />
  );
}