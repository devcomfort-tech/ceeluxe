import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Footer from "./components/Footer";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Routes>
        <Route
          path="/"
          element={<Home searchTerm={searchTerm} />}
        />
        <Route 
          path="/product/:id" 
          element={<ProductDetails />} 
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App; 
       