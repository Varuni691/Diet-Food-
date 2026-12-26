
import { useState } from 'react'
import './Contact.css'

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    alert('Thank you for contacting DietFood!')

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <div className="contact-page">

      <div className="container">

        <h1 className="text-center">Contact Us</h1>

        <p className="text-center">
          We would love to hear from you!
        </p>

        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              className="form-control"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button className="btn btn-success mt-4 w-100">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Contact
