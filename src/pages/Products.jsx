
import { useContext, useState } from 'react'
import { Outlet, Link, useSearchParams } from 'react-router-dom'

import { CartContext } from '../context/CartContext'

import './Products.css'

function Products() {

  const { totalItems } = useContext(CartContext)

  const [searchParams, setSearchParams] = useSearchParams()

  const [searchText, setSearchText] = useState(
    searchParams.get('search') || ''
  )

  const categories = [
    { id: 1, key: 'salads', name: 'Salads' },
    { id: 2, key: 'proteinMeals', name: 'Protein Meals' },
    { id: 3, key: 'dietMeals', name: 'Diet Meals' },
    { id: 4, key: 'healthySnacks', name: 'Healthy Snacks' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()

    const value = searchText.trim()

    console.log('Searched Product:', value)

    if (value) {
      setSearchParams({ search: value })
    } else {
      setSearchParams({})
    }
  }

  const handleCategoryClick = () => {
    setSearchText('')
    setSearchParams({})
  }

  return (
    <div className="products-page">

      <div className="container py-5">

        <h1 className="text-center">
          Our Healthy Foods
        </h1>

        <p className="text-center">
          Choose your favourite healthy meals
        </p>

        {/* Search Bar */}

        <form
          className="product-search my-4"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            className="form-control"
            placeholder="Search healthy food..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-success mt-2"
          >
            Search
          </button>

        </form>

        {/* Categories */}

        <div className="category-buttons text-center my-4">

          {categories.map((category) => (

            <Link
              key={category.id}
              to={`/products/${category.key}`}
              onClick={handleCategoryClick}
              className="btn btn-outline-success me-2 mb-2"
            >
              {category.name}
            </Link>

          ))}

        </div>

        {/* Cart Count */}

        <div className="text-end mb-3">
          <h5>🛒 Cart Items: {totalItems}</h5>
        </div>

        {/* Product Display */}

        <Outlet />

      </div>

    </div>
  )
}

export default Products
