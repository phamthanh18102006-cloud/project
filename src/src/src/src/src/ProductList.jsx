import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Produces oxygen at night and thrives in low light.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Easy to care for and helps filter indoor air.',
          cost: '$12',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?auto=format&fit=crop&w=600&q=80',
          description: 'Calming scent and lovely purple blooms.',
          cost: '$18',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=600&q=80',
          description: 'Sweet fragrance, especially in the evening.',
          cost: '$20',
        },
      ],
    },
  ];

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isAddedToCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px', background: '#2e7d32', color: '#fff' }}>
        <button onClick={onHomeClick} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>
          Paradise Nursery
        </button>
        <div>
          <button onClick={() => setShowCart(false)} style={{ marginRight: '12px', cursor: 'pointer' }}>
            Plants
          </button>
          <button onClick={() => setShowCart(true)} style={{ cursor: 'pointer' }}>
            Cart ({totalQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '24px' }}>
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} style={{ marginBottom: '32px' }}>
              <h2>{categoryObj.category}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
                {categoryObj.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div key={plant.name} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}>
                      <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '6px' }} />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p><strong>{plant.cost}</strong></p>
                      <button
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                        style={{ padding: '8px 14px', cursor: added ? 'not-allowed' : 'pointer' }}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
