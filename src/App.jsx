import { Provider } from 'react-redux';
import { store } from './store/store';
import { AuthProvider } from './context/Context';
import LoginForm from './components/LoginForm';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <div className="App">
          <h1>State Management Demo</h1>
          <LoginForm />
          <ProductList />
          <Cart />
        </div>
      </AuthProvider>
    </Provider>
  );
}

export default App;


