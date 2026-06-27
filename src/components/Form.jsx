import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Form.css";

function Form() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    countryCode: "+91",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    switch (name) {
      case "firstName":
        return value.trim() === "" ? "First Name is required" : "";

      case "lastName":
        return value.trim() === "" ? "Last Name is required" : "";

      case "username":
        return value.length < 4
          ? "Username must be at least 4 characters"
          : "";

      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "Invalid Email";

      case "password":
        return value.length < 6
          ? "Password must be at least 6 characters"
          : "";

      case "phone":
        return /^[0-9]{10}$/.test(value)
          ? ""
          : "Phone number must contain 10 digits";

      case "country":
        return value.trim() === "" ? "Country is required" : "";

      case "city":
        return value.trim() === "" ? "City is required" : "";

      case "pan":
        return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)
          ? ""
          : "Invalid PAN";

      case "aadhaar":
        return /^[0-9]{12}$/.test(value)
          ? ""
          : "Invalid Aadhaar Number";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: validate(name, value),
    });
  };

  const isFormValid =
  Object.values(formData).every((value) => value.trim() !== "") &&
  Object.values(errors).every((err) => err === "");

  const handleSubmit = (e) => {
  e.preventDefault();

  let newErrors = {};

  Object.keys(formData).forEach((key) => {
    newErrors[key] = validate(key, formData[key]);
  });

  setErrors(newErrors);

  const hasError = Object.values(newErrors).some(
    (error) => error !== ""
  );

  if (!hasError) {
    navigate("/details", {
      state: formData,
    });
  }
};

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>

        <h2>Registration Form</h2>

        {/* First Name */}

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className={errors.firstName ? "errorInput" : ""}
        />

        {errors.firstName && (
          <span className="error">{errors.firstName}</span>
        )}

        {/* Last Name */}

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className={errors.lastName ? "errorInput" : ""}
        />

        {errors.lastName && (
          <span className="error">{errors.lastName}</span>
        )}

        {/* Username */}

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className={errors.username ? "errorInput" : ""}
        />

        {errors.username && (
          <span className="error">{errors.username}</span>
        )}

        {/* Email */}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? "errorInput" : ""}
        />

        {errors.email && (
          <span className="error">{errors.email}</span>
        )}

                {/* Password */}

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "errorInput" : ""}
          />

          <button
            type="button"
            className="show-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {errors.password && (
          <span className="error">{errors.password}</span>
        )}

        {/* Country Code */}

        <select
          name="countryCode"
          value={formData.countryCode}
          onChange={handleChange}
        >
          <option value="+91">+91 (India)</option>
          <option value="+1">+1 (USA)</option>
          <option value="+44">+44 (UK)</option>
          <option value="+61">+61 (Australia)</option>
        </select>

        {/* Phone */}

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? "errorInput" : ""}
        />

        {errors.phone && (
          <span className="error">{errors.phone}</span>
        )}

        {/* Country */}

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          className={errors.country ? "errorInput" : ""}
        />

        {errors.country && (
          <span className="error">{errors.country}</span>
        )}

        {/* City */}

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          className={errors.city ? "errorInput" : ""}
        />

        {errors.city && (
          <span className="error">{errors.city}</span>
        )}

        {/* PAN */}

        <input
          type="text"
          name="pan"
          placeholder="PAN Number"
          value={formData.pan}
          onChange={handleChange}
          style={{ textTransform: "uppercase" }}
          className={errors.pan ? "errorInput" : ""}
        />

        {errors.pan && (
          <span className="error">{errors.pan}</span>
        )}

        {/* Aadhaar */}

        <input
          type="text"
          name="aadhaar"
          placeholder="Aadhaar Number"
          value={formData.aadhaar}
          onChange={handleChange}
          className={errors.aadhaar ? "errorInput" : ""}
        />

        {errors.aadhaar && (
          <span className="error">{errors.aadhaar}</span>
        )}

        <button
          type="submit"
          disabled={!isFormValid}
          className="submit-btn"
        >
          Submit
        </button>

      </form>
    </div>
  );
}

export default Form;