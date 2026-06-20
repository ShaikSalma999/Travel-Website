import React, {useState} from 'react'
import "./Validation.css";

export default function Validation() {
    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    address: "",
    city: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    } else if (formData.firstName.length < 3) {
      newErrors.firstName = "Minimum 3 characters required";
    }

    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    }

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone) {
      newErrors.phone = "Phone Number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit number";
    }

    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    
    if (!formData.dob) {
      newErrors.dob = "Date of Birth is required";
    }

    
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    } else if (formData.address.length < 10) {
      newErrors.address = "Address must be at least 10 characters";
    }

    
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    
    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setSubmitted(true);
      alert("Form Submitted Successfully!");
    } else {
      setErrors(validationErrors);
      setSubmitted(false);
    }
  };
  return (
    <div>
      
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
          />
          <span>{errors.firstName}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
          />
          <span>{errors.lastName}</span>
        </div>

        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <span>{errors.email}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />
          <span>{errors.phone}</span>
        </div>

        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <span>{errors.password}</span>
        </div>

        <div className="input-group">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />
          <span>{errors.confirmPassword}</span>
        </div>

        <div className="input-group">
          <input type="date" name="dob" onChange={handleChange} />
          <span>{errors.dob}</span>
        </div>

        <div className="input-group">
          <textarea
            name="address"
            placeholder="Address"
            onChange={handleChange}
          ></textarea>
          <span>{errors.address}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
          <span>{errors.city}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            name="country"
            placeholder="Country"
            onChange={handleChange}
          />
          <span>{errors.country}</span>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="success">
          <h3>Form Submitted Successfully ✅</h3>
        </div>
      )}
    </div>
  )
}
