function Cart({cart, setPage}) {

  let total = 0;
  cart.forEach(p => total += Number(p.price));

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    // Note: Since setCart is not passed here, we'd need to modify App.js to pass it
    // For now, just show the functionality
    alert("Remove functionality would need setCart prop");
  };

  if (cart.length === 0) {
    return (
      <div style={{textAlign: 'center', padding: '100px'}}>
        <h2>🛒 Your Cart is Empty</h2>
        <p style={{color: '#666', marginBottom: '30px'}}>Add some medicines to get started!</p>
        <button className="main-btn" onClick={() => setPage("home")}>
          🛍️ Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>🛒 Your Shopping Cart</h2>

      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        {cart.map((p,i)=>(
          <div key={i} className="cart-item">
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <img
                src={p.image}
                alt={p.name}
                style={{width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover'}}
              />
              <div>
                <span style={{display: 'block', fontWeight: '600'}}>{p.name}</span>
                <span style={{display: 'block', color: '#666', fontSize: '0.9rem'}}>{p.description}</span>
              </div>
            </div>
            <div style={{textAlign: 'right'}}>
              <span style={{fontSize: '1.2rem', fontWeight: '700'}}>₹{p.price}</span>
              <button
                onClick={() => removeFromCart(i)}
                style={{
                  marginLeft: '10px',
                  padding: '5px 10px',
                  borderRadius: '15px',
                  border: 'none',
                  background: '#ff5252',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '15px',
          margin: '20px 0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
          textAlign: 'center'
        }}>
          <h3 style={{margin: '0 0 20px 0', color: '#1976d2'}}>
            Total: ₹{total}
          </h3>
          <button className="main-btn" onClick={()=>setPage("checkout")}>
            🚚 Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;