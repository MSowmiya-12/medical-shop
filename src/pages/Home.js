import { useEffect, useState } from "react";

function Home({cart, setCart}) {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://opensheet.elk.sh/1OB3SN9EDpgZ3gf_AMJG35RlA7By8FV916REVPoSOeiE/Sheet1")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
    // Simple feedback animation could be added here
  };

  if (loading) {
    return (
      <div style={{textAlign: 'center', padding: '100px'}}>
        <div className="loading" style={{width: '50px', height: '50px', margin: '0 auto 20px'}}></div>
        <p style={{color: '#666', fontSize: '1.1rem'}}>Loading our medicines...</p>
      </div>
    );
  }

  return (
    <div>
      <h2>🛍️ Our Medicines</h2>

      <div className="grid">
        {products.map((p,i)=>(
          <div key={i} className="card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <h4>₹{p.price}</h4>

            <button onClick={() => addToCart(p)}>
              🛒 Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;