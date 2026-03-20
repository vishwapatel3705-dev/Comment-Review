import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  // Load from localStorage
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("formData");
    return saved
      ? JSON.parse(saved)
      : { name: "", email: "", rating: "", comment: "" };
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Uncontrolled (file input)
  const fileRef = useRef();

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  // Handle change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let err = {};

    if (!formData.name) err.name = "Name is required";
    if (!formData.email.includes("@")) err.email = "Valid email required";
    if (!formData.rating) err.rating = "Select rating";

    return err;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);

      console.log("Data:", formData);
      console.log("File:", fileRef.current.files[0]);

      // Clear localStorage + form
      localStorage.removeItem("formData");
      setFormData({ name: "", email: "", rating: "", comment: "" });
    }
  };

  return (
    <div className="container">
      <h1>Feedback Form</h1>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <p className="error">{errors.name}</p>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p className="error">{errors.email}</p>

        {/* Rating */}
        <select name="rating" value={formData.rating} onChange={handleChange}>
          <option value="">Select Rating</option>
          <option value="5">Excellent</option>
          <option value="4">Good</option>
          <option value="3">Average</option>
        </select>
        <p className="error">{errors.rating}</p>

        {/* Comment */}
        <textarea
          name="comment"
          placeholder="Write feedback"
          value={formData.comment}
          onChange={handleChange}
        />

        {/* Uncontrolled */}
        <input type="file" ref={fileRef} />

        <button type="submit">Submit</button>
      </form>

      {/* Success Message */}
      {submitted && (
        <div className="success">Form Submitted Successfully ✅</div>
      )}
    </div>
  );
}

export default App;
