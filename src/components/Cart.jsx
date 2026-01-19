import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../store/cartSlice';
import { useAuth } from '../context/Context';

export default function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
        <h3>Cart</h3>
        <p>Please login to view cart</p>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>Cart ({cartItems.length} items)</h3>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ border: '1px solid #eee', padding: '10px', margin: '5px' }}>
              <h4>{item.name}</h4>
              <p>Price: ${item.price} x {item.quantity}</p>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{ margin: '5px', padding: '5px' }}
              >
                Remove
              </button>
            </div>
          ))}
          <div style={{ marginTop: '20px', fontWeight: 'bold' }}>
            Total: ${total.toFixed(2)}
          </div>
          <button 
            onClick={() => dispatch(clearCart())}
            style={{ margin: '10px 5px', padding: '10px' }}
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}