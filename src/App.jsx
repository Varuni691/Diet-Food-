
import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductList from './pages/ProductList'
import Contact from './pages/Contact'
import Cart from './pages/Cart'

import { CartProvider } from './context/CartContext'

function App() {

  return (
    <CartProvider>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/products" element={<Products />}>

          <Route index element={<ProductList />} />

          <Route path=":category" element={<ProductList />} />

        </Route>

        <Route path="/cart" element={<Cart />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </CartProvider>
  )
}

export default App
