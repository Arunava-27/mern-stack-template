import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../features/auth/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        loginUser({
          email: e.target.email.value,
          password: e.target.password.value,
        })
      ).unwrap();

      // ✅ redirect ONLY after successful login
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Login failed:", err);
      alert("Invalid email or password");
    }
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 w-80">
      <input
        name="email"
        placeholder="Email"
        className="w-full mb-3 border p-2"
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="w-full mb-3 border p-2"
        required
      />
      <button
        type="submit"
        className="w-full bg-black text-white py-2"
      >
        Login
      </button>
    </form>
  );
}