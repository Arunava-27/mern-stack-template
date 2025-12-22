import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../features/auth/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector(state => state.auth.token);

  const submit = (e) => {
    e.preventDefault();
    dispatch(loginUser({
      email: e.target.email.value,
      password: e.target.password.value
    }));
  };

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate]);

  return (
    <form onSubmit={submit} className="bg-white p-6 w-80">
      <input name="email" placeholder="Email" className="w-full mb-3 border p-2" />
      <input name="password" type="password" placeholder="Password" className="w-full mb-3 border p-2" />
      <button className="w-full bg-black text-white py-2">Login</button>
    </form>
  );
}
