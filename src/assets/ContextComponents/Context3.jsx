import React,{useContext} from 'react'
import { AppContext } from '../../App'
import "./Context.css"

export default function Context3() {
    const {
    formData,
    setFormData,
    errors,
    handleSubmit,
  } = useContext(AppContext);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <div className="card">
      <h2>Context 3</h2>
    
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <span className="error">{errors.name}</span>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <span className="error">{errors.email}</span>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />
        <span className="error">{errors.password}</span>

        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
        />
        <span className="error">{errors.city}</span>

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
