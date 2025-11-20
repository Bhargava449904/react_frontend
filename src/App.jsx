import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./compoents/Register"
import Login from "./compoents/login";
import Products from "./compoents/Products";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/products" element={<Products/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

