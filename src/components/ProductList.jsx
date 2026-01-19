import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { addProduct, updateProduct, removeProduct } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { useAuth } from '../context/Context';

export default function ProductList() {
  const products = useSelector(state => state.products.items);
  const dispatch = useDispatch();
  const { userRole, isLoggedIn } = useAuth();
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '' });
  const [editingId, setEditingId] = useState(null);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price) {
      dispatch(addProduct({ ...newProduct, price: Number(newProduct.price) }));
      setNewProduct({ name: '', price: '', category: '' });
    }
  };

  const handleUpdateProduct = (product) => {
    dispatch(updateProduct(product));
    setEditingId(null);
  };

  const isAdmin = isLoggedIn && userRole === 'admin';

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>Products</h3>
      
      {isAdmin && (
        <form onSubmit={handleAddProduct} style={{ marginBottom: '20px' }}>
          <input
            placeholder="Product name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            style={{ margin: '5px', padding: '5px' }}
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            style={{ margin: '5px', padding: '5px' }}
          />
          <input
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
            style={{ margin: '5px', padding: '5px' }}
          />
          <button type="submit" style={{ margin: '5px', padding: '5px' }}>Add Product</button>
        </form>
      )}

      <div>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #eee', padding: '10px', margin: '5px' }}>
            {editingId === product.id ? (
              <EditProduct product={product} onSave={handleUpdateProduct} onCancel={() => setEditingId(null)} />
            ) : (
              <>
                <h4>{product.name}</h4>
                <p>Price: ${product.price}</p>
                <p>Category: {product.category}</p>
                {isLoggedIn && (
                  <button onClick={() => dispatch(addToCart(product))} style={{ margin: '5px', padding: '5px' }}>
                    Add to Cart
                  </button>
                )}
                {isAdmin && (
                  <>
                    <button onClick={() => setEditingId(product.id)} style={{ margin: '5px', padding: '5px' }}>
                      Edit
                    </button>
                    <button onClick={() => dispatch(removeProduct(product.id))} style={{ margin: '5px', padding: '5px' }}>
                      Delete
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EditProduct({ product, onSave, onCancel }) {
  const [editData, setEditData] = useState(product);

  return (
    <div>
      <input
        value={editData.name}
        onChange={(e) => setEditData({...editData, name: e.target.value})}
        style={{ margin: '5px', padding: '5px' }}
      />
      <input
        type="number"
        value={editData.price}
        onChange={(e) => setEditData({...editData, price: Number(e.target.value)})}
        style={{ margin: '5px', padding: '5px' }}
      />
      <input
        value={editData.category}
        onChange={(e) => setEditData({...editData, category: e.target.value})}
        style={{ margin: '5px', padding: '5px' }}
      />
      <button onClick={() => onSave(editData)} style={{ margin: '5px', padding: '5px' }}>Save</button>
      <button onClick={onCancel} style={{ margin: '5px', padding: '5px' }}>Cancel</button>
    </div>
  );
}