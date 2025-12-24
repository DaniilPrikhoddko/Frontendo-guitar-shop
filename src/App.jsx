import { useState, useEffect } from 'react';
import { guitars } from './data'
import { loadCartFromStorage } from './cartService'; 
import { Routes, Route, Link } from 'react-router-dom';
import PayPage from './payPage';
import ProductPage from './productPage';
import './App.css'

function App() {
  const [cart, setCart] = useState(function() {
    return loadCartFromStorage();
  });

  useEffect(function() {
    const data = JSON.stringify(cart);
    localStorage.setItem('guitar-cart', data);
    console.log('Данные обновлены');
  }, [cart]);

  function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total = total + cart[i].price;
    }
    return total;
  }

  function addToCart(guitar) {
    const newCart = [...cart, guitar];
    setCart(newCart);
  };

  function removeFromCart(indexToRemove) {
  const newCart = cart.filter(function(_, index) {
    return index !== indexToRemove;
  });
  setCart(newCart);
}

let cartContent;

if (cart.length === 0) {
  cartContent = <p style={{ color: '#999' }}>Пусто...</p>;
} else {
  cartContent = (
    <>
      {cart.map(function(item, index) {
        return (
          <div key={index} className="cart-item">
            <span>{item.name}</span>
            <button className="remove-btn" onClick={function() { removeFromCart(index); }}>×</button>
          </div>
        );
      })}
      
      <div style={{ borderTop: '2px solid #333', marginTop: '20px', paddingTop: '15px' }}>
        <h3 style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Итого:</span>
          <span>{calculateTotal().toLocaleString()} ₽</span>
        </h3>
        <Link 
          to="/pay" 
          className="buy-button" 
          style={{ 
            display: 'block', 
            textAlign: 'center', 
            textDecoration: 'none',
            marginTop: '20px',
            background: '#28a745'
          }}
        >
          Перейти к оплате
        </Link>
      </div>
    </>
  );
}

return (
  <div className="shop-container">
    {/*Левая часть: каталог*/}
    <div style={{ flex: 1 }}>
      <Routes>
        <Route path="/" element={
          <div className="catalog-grid">
            {guitars.map(function(g) {
              return (
                <div key={g.id} className="guitar-card">
                  <Link to={"/product/" + g.id}>
                    <img src={g.image} alt={g.name} style={{ width: '100%', height: '160px', objectFit: 'contain' }} />
                  </Link>
                  <h3 style={{ margin: '15px 0 5px' }}>{g.name}</h3>
                  <p>{g.price.toLocaleString()} ₽</p>
                  <button className="buy-button" onClick={function() { addToCart(g); }}>
                    В корзину
                  </button>
                </div>
              );
            })}
          </div>
        } />

        <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />

        <Route path="/pay" element={
          <PayPage
            cart={cart} 
            clearCart={function() { setCart([]); }} 
          />
        } />
      </Routes>
    </div>

    {/*Правая часть: корзина*/}
    <div className="cart-sidebar">
      <h2 style={{ marginTop: 0 }}>Корзина</h2>
      <p>Товаров: {cart.length}</p>
      {cartContent}
    </div>
  </div>
);
}

export default App;