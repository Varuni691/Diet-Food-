
import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './Navbar.css'

function Navbar() {
  const { totalItems } = useContext(CartContext)

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <Link className="navbar-brand fw-bold text-success fs-3" to="/">
        🥗 DietFood
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarMenu">
        <ul className="navbar-nav ms-auto gap-lg-3">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">Home</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/about">About</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/products">Products</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/cart">
              Cart ({totalItems})
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
