import { useState } from "react";

function Navbar({setPage, cart}) {

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleAdminClick = () => {
    setShowAdminModal(true);
    setPasswordError("");
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if(adminPassword === "admin123"){
      setShowAdminModal(false);
      setAdminPassword("");
      window.open("https://docs.google.com/spreadsheets/d/1OB3SN9EDpgZ3gf_AMJG35RlA7By8FV916REVPoSOeiE/edit?usp=sharing", "_blank");
    } else {
      setPasswordError("Wrong Password");
    }
  };

  const closeModal = () => {
    setShowAdminModal(false);
    setAdminPassword("");
    setPasswordError("");
  };

  return (
    <>
      <div className="navbar">
        <h2>🏥 Modern Medicals</h2>

        <div style={{display: 'flex', alignItems: 'center'}}>
          <button onClick={()=>setPage("home")}>
            🏠 Home
          </button>
          <button onClick={()=>setPage("cart")}>
            🛒 Cart ({cart.length})
          </button>
          <button onClick={()=>setPage("contact")}>
            📞 Contact
          </button>
          <button onClick={handleAdminClick} style={{background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)'}}>
            ➕ Add Product
          </button>
        </div>
      </div>

      {showAdminModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>🔐 Admin Access</h3>
            <p>Enter password to add products</p>
            <form onSubmit={handleAdminSubmit}>
              <input
                type="password"
                placeholder="Enter admin password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                style={{width: '100%', padding: '12px', margin: '10px 0', borderRadius: '8px', border: '2px solid #ddd'}}
              />
              {passwordError && <p style={{color: '#ff5252', margin: '5px 0'}}>{passwordError}</p>}
              <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
                <button type="submit" className="main-btn" style={{flex: 1}}>
                  Submit
                </button>
                <button type="button" onClick={closeModal} className="main-btn" style={{flex: 1, background: 'linear-gradient(135deg, #757575 0%, #616161 100%)'}}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;