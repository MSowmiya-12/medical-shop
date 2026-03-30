import { useState } from "react";

function Checkout({cart, setCart, setPage}) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(phone.replace(/\s/g, ''))) newErrors.phone = "Please enter a valid 10-digit phone number";
    if (!address.trim()) newErrors.address = "Delivery address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendOrder = () => {
    if (!validateForm()) return;

    let msg = "🏥 Medical Order\n\n";

    cart.forEach(p => {
      msg += `💊 ${p.name} - ₹${p.price}\n`;
    });

    const total = cart.reduce((sum, p) => sum + Number(p.price), 0);
    msg += `\n💰 Total: ₹${total}\n\n`;

    msg += `👤 Name: ${name}\n`;
    msg += `📱 Phone: ${phone}\n`;
    msg += `🏠 Address: ${address}\n\n`;

    msg += "Thank you for choosing our premium medical services! 🏥✨";

    window.open("https://wa.me/919042572036?text="+encodeURIComponent(msg));

    // Clear the cart and redirect to home
    setCart([]);
    setPage("home");
  };

  const total = cart.reduce((sum, p) => sum + Number(p.price), 0);

  return (
    <div>
      <h2>📦 Secure Checkout</h2>

      <div className="form-box">
        <h2 style={{marginBottom: '30px'}}>📋 Delivery Details</h2>

        <div style={{marginBottom: '20px'}}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{borderColor: errors.name ? '#ff5252' : undefined}}
          />
          {errors.name && <p style={{color: '#ff5252', fontSize: '0.8rem', margin: '5px 0'}}>{errors.name}</p>}
        </div>

        <div style={{marginBottom: '20px'}}>
          <input
            type="tel"
            placeholder="Phone Number (10 digits)"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={{borderColor: errors.phone ? '#ff5252' : undefined}}
          />
          {errors.phone && <p style={{color: '#ff5252', fontSize: '0.8rem', margin: '5px 0'}}>{errors.phone}</p>}
        </div>

        <div style={{marginBottom: '20px'}}>
          <textarea
            placeholder="Complete Delivery Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            rows="4"
            style={{borderColor: errors.address ? '#ff5252' : undefined}}
          />
          {errors.address && <p style={{color: '#ff5252', fontSize: '0.8rem', margin: '5px 0'}}>{errors.address}</p>}
        </div>

        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <h3 style={{margin: '0 0 10px 0', color: '#333'}}>Order Summary</h3>
          <p style={{margin: '0', color: '#666'}}>
            {cart.length} item{cart.length !== 1 ? 's' : ''} • Total: ₹{total}
          </p>
        </div>

        <button className="main-btn" onClick={sendOrder}>
          📱 Send Order via WhatsApp
        </button>

        <p style={{fontSize: '0.8rem', color: '#666', marginTop: '15px'}}>
          Your order will be processed securely and delivered promptly.
        </p>
      </div>
    </div>
  );
}

export default Checkout;