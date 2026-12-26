
import { useParams, useSearchParams } from 'react-router-dom'
import { useContext } from 'react'

import { CartContext } from '../context/CartContext'

import salads from '../data/salads'
import proteinMeals from '../data/proteinMeals'
import dietMeals from '../data/dietMeals'
import healthySnacks from '../data/healthySnacks'

function ProductList() {

  const { category } = useParams()
  const [searchParams] = useSearchParams()

  // Cart Context
  const { addToCart, toastMessage } = useContext(CartContext)

  const search = searchParams.get('search') || ''

  const productData = {
    salads,
    proteinMeals,
    dietMeals,
    healthySnacks
  }

  // All products from all categories
  const allProducts = [
    ...salads,
    ...proteinMeals,
    ...dietMeals,
    ...healthySnacks
  ]

  // Selected category products
  const categoryProducts = category
    ? productData[category] || []
    : allProducts

  // Search functionality
  const products = search.trim()
    ? allProducts.filter((product) =>
        `${product.name} ${product.description}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
    : categoryProducts

  return (
    <div>

      {/* Success Popup */}
      {toastMessage && (
        <div
          className="cart-toast"
          role="status"
          style={{
            position: 'fixed',
            top: '90px',
            right: '20px',
            backgroundColor: '#198754',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '8px',
            zIndex: 9999,
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
          }}
        >
          ✓ {toastMessage}
        </div>
      )}

      {/* Search Heading */}
      {search && (
        <h4 className="mb-4">
          Search Results for "{search}"
        </h4>
      )}

      {/* No Products Found */}
      {products.length === 0 && (
        <h4 className="text-center my-5 text-danger">
          {search
            ? `Sorry! "${search}" Product Not Found.`
            : 'No products available in this category.'}
        </h4>
      )}

      {/* Display Products */}
      {products.length > 0 && (
        <div className="row">

          {products.map((product) => (

            <div className="col-md-4 mb-4" key={product.id}>

              <div className="card product-card h-100">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body">

                  <h5>{product.name}</h5>

                  <p>{product.description}</p>

                  <h5 className="text-success">
                    ₹{product.price}
                  </h5>

                  <button
                    className="btn btn-success w-100"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  )
}

export default ProductList
