import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../assets/css/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }
    
    try {
      const res = await axios.post(
        "https://theamankrpandey.pythonanywhere.com/login/",
        formData,
        { 
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          }
        }
      );
      
      if (res.data.success || res.status === 200) {
        localStorage.setItem("account_name", res.data.name);
        localStorage.setItem("account_id", res.data.id || "");
        window.dispatchEvent(new Event("auth-changed"));
        setTimeout(() => navigate("/home"), 500);
      }
    } catch (err) {
      console.error("Login error:", err);
      const errorMsg = err.response?.data?.message || err.message || "Something went wrong. Please try again.";
      setError(errorMsg);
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
          <h2>Welcome Back,<br />We Missed You</h2>
          <p>Log in to track your orders, save your favourite dishes, and reserve your table.</p>
        </div>
        <div className="rasoi-auth-stats">
          <div><strong>4.9/5</strong><span>Avg. Rating</span></div>
          <div><strong>20 min</strong><span>Fast Delivery</span></div>
          <div><strong>15+</strong><span>Expert Chefs</span></div>
        </div>
      </div>

      <div className="rasoi-auth-panel">
        <div className="rasoi-auth-form-box">

          <h1 className="rasoi-auth-title">Log in to your account</h1>
          <p className="rasoi-auth-subtitle">Enter your details to continue.</p>

          {error && (
            <div className="rasoi-auth-messages">
              <p className="rasoi-message">{error}</p>
            </div>
          )}

          <form className="rasoi-auth-form" onSubmit={handleSubmit}>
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

            <label className="rasoi-field-label" htmlFor="password">Password</label>
            <input
              className="rasoi-field-input"
              type="password"
              id="password"
              name="password"
              placeholder="Your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button className="rasoi-submit-btn" type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="rasoi-auth-switch">
            New to Swadeshi Rasoi? <Link to="/register">Create an account</Link>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Login;