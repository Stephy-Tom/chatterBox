import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import API from "../services/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/auth/login", form);

      localStorage.setItem("userInfo", JSON.stringify(data));

      // 🔥 REDIRECT
      navigate("/chat");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
     <AuthLayout>
      <div className="login-page"  style={{
   
  
  }}>
    <form onSubmit={handleSubmit} className="form">
      <input required
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}/>
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
       
      <button type="submit">Login</button>
      <p>
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
    </form>
    </div>
     </AuthLayout>
  );
}