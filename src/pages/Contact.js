import { useState } from "react";

function Contact(){

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(phone.replace(/\s/g, ''))) newErrors.phone = "Please enter a valid 10-digit phone number";
    if (!msg.trim()) newErrors.msg = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const send = () => {
    if (!validateForm()) return;

    let text = "📞 Customer Inquiry\n\n";

    text += `👤 Name: ${name}\n`;
    text += `📱 Phone: ${phone}\n`;
    text += `💬 Message: ${msg}\n\n`;

    text += "From: Medical Shop Website";

    window.open("https://wa.me/919042572036?text="+encodeURIComponent(text));
  };

  return (
    <div>
      <h2>📞 Contact Our Pharmacy</h2>

      <div className="form-box">
        <h2 style={{marginBottom: '10px'}}>💬 Get in Touch</h2>
        <p style={{color: '#666', marginBottom: '30px', fontSize: '0.9rem'}}>
          Have questions about our medicines? We're here to help!
        </p>

        <div style={{marginBottom: '20px'}}>
          <input
            type="text"
            placeholder="Your Full Name"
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
            placeholder="How can we help you today?"
            value={msg}
            onChange={e => setMsg(e.target.value)}
            rows="5"
            style={{borderColor: errors.msg ? '#ff5252' : undefined}}
          />
          {errors.msg && <p style={{color: '#ff5252', fontSize: '0.8rem', margin: '5px 0'}}>{errors.msg}</p>}
        </div>

        <button className="main-btn" onClick={send}>
          📱 Send via WhatsApp
        </button>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          background: '#e3f2fd',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <p style={{margin: '0', color: '#1976d2', fontSize: '0.9rem'}}>
            🏥 <strong>Emergency?</strong> Call us directly: +91 9042572036
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;