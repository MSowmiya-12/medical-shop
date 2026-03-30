import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";

function App(){

  const [page,setPage] = useState("home");
  const [cart,setCart] = useState([]);

  return (
    <div>

      <Navbar setPage={setPage} cart={cart}/>

      {page==="home" && <Home cart={cart} setCart={setCart}/>}
      {page==="cart" && <Cart cart={cart} setPage={setPage}/>}
      {page==="checkout" && <Checkout cart={cart} setCart={setCart} setPage={setPage}/>}
      {page==="contact" && <Contact/>}

    </div>
  );
}

export default App;