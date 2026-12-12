import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../assets/css/Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post(
        "https://theamankrpandey.pythonanywhere.com/register/",
        formData,
        { withCredentials: true }
      );
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rasoi-auth-wrapper">

      <div className="rasoi-auth-visual">
        <div className="rasoi-auth-visual-overlay"></div>
        <div className="rasoi-auth-brand">
          <span className="rasoi-brand-mark">🍲</span>
          <span className="rasoi-brand-name">Swadeshi <em>Rasoi</em></span>
        </div>
        <div className="rasoi-auth-tagline">
          <h2>Delicious Food<br />for Every Moment</h2>
          <p>Create your account and order your favourites in a few taps — fresh ingredients, award-winning recipes, delivered fast.</p>
        </div>
        <div className="rasoi-auth-stats">
          <div><strong>850+</strong><span>Happy Customers</span></div>
          <div><strong>120+</strong><span>Menu Items</span></div>
          <div><strong>12yr</strong><span>Experience</span></div>
        </div>
      </div>

      <div className="rasoi-auth-panel">
        <div className="rasoi-auth-form-box">

          <h1 className="rasoi-auth-title">Create your account</h1>
          <p className="rasoi-auth-subtitle">Join Swadeshi Rasoi and start ordering in minutes.</p>

          {error && (
            <div className="rasoi-auth-messages">
              <p className="rasoi-message">{error}</p>
            </div>
          )}

          <form className="rasoi-auth-form" onSubmit={handleSubmit}>
            <label className="rasoi-field-label" htmlFor="full_name">Full Name</label>
            <input
              className="rasoi-field-input"
              type="text"
              id="full_name"
              name="full_name"
              placeholder="Aman Kumar"
              value={formData.full_name}
              onChange={handleChange}
              required
            />

            <label className="rasoi-field-label" htmlFor="email">Email Address</label>
            <input
              className="rasoi-field-input"
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label className="rasoi-field-label" htmlFor="phone">Phone Number</label>
            <input
              className="rasoi-field-input"
              type="tel"
              id="phone"
              name="phone"
              placeholder="98765 43210"
              value={formData.phone}
              onChange={handleChange}
            />

            <label className="rasoi-field-label" htmlFor="password">Password</label>
            <input
              className="rasoi-field-input"
              type="password"
              id="password"
              name="password"
              placeholder="At least 6 characters"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <label className="rasoi-field-label" htmlFor="confirm_password">Confirm Password</label>
            <input
              className="rasoi-field-input"
              type="password"
              id="confirm_password"
              name="confirm_password"
              placeholder="Re-enter password"
              value={formData.confirm_password}
              onChange={handleChange}
              required
            />

            <button className="rasoi-submit-btn" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="rasoi-auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Register;