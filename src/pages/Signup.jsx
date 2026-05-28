import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/auth/signup", form);

      localStorage.setItem("userInfo", JSON.stringify(data));
      alert("Signup successful");
       navigate("/chat");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <AuthLayout>
    <form onSubmit={handleSubmit} className="form">
      <input required
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input required
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input required
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Signup</button>
       <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
    </form>
    </AuthLayout>
  );
}