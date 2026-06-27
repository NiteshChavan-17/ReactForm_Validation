import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No Data Found!</h2>
        <button onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="details-container">
      <h1>Submitted Details</h1>

      <div className="details-card">

        <p><strong>First Name:</strong> {data.firstName}</p>

        <p><strong>Last Name:</strong> {data.lastName}</p>

        <p><strong>Username:</strong> {data.username}</p>

        <p><strong>Email:</strong> {data.email}</p>

        <p><strong>Password:</strong> {data.password}</p>

        <p>
          <strong>Phone Number:</strong>{" "}
          {data.countryCode} {data.phone}
        </p>

        <p><strong>Country:</strong> {data.country}</p>

        <p><strong>City:</strong> {data.city}</p>

        <p><strong>PAN:</strong> {data.pan}</p>

        <p><strong>Aadhaar:</strong> {data.aadhaar}</p>

        <button
          className="submit-btn"
          onClick={() => navigate("/")}
        >
          Back
        </button>

      </div>
    </div>
  );
}

export default Details;