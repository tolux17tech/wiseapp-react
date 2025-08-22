import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "../pages/Product";
import AppLayout from "../pages/AppLayout";
import Homepage from "../pages/Homepage";
import PageNotFound from "../pages/PageNotFound";
import Login from "../pages/Login";
import Pricing from "../pages/Pricing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="product" element={<Product />}></Route>
        <Route path="pricing" element={<Pricing />}></Route>
        <Route path="login" element={<Login />}></Route>
        <Route path="app" element={<AppLayout />}></Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
