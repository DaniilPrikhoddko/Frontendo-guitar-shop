import { useParams, Link } from 'react-router-dom';
import { guitars } from './data';

function ProductPage({ addToCart }) {
  const { id } = useParams();
  const guitar = guitars.find(function(g) { return g.id === parseInt(id) });

  if (!guitar) return <h2>Гитара не найдена</h2>;

  return (
  <div className="product-page">
    <Link to="/" className="back-link">Назад в каталог</Link>
    
    <div className="product-content">
      
      <div className="product-image-container">
        <img src={guitar.image} alt={guitar.name} />
      </div>

      <div className="product-info">
        <h1>{guitar.name}</h1>
        <p className="product-price">{guitar.price.toLocaleString()} ₽</p>
        
        <div style={{ borderTop: '1px solid #eee', paddingTop: '20px' }}>
          <h3>Описание</h3>
          <p>{guitar.description}</p>
          
          <ul className="specs-list">
            <li><strong>Лады:</strong> {guitar.frets}</li>
            <li><strong>Корпус:</strong> {guitar.body}</li>
          </ul>
        </div>

        <button 
          className="buy-button" 
          style={{ width: '300px', marginTop: '30px' }}
          onClick={function() { addToCart(guitar); }}
        >
          Добавить в корзину
        </button>
      </div>

    </div>
  </div>
);
}

export default ProductPage;