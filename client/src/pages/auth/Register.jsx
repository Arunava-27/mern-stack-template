import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../features/auth/authSlice";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector(state => state.auth.accessToken);

  const submit = (e) => {
    e.preventDefault();
    dispatch(registerUser({
      name: e.target.name.value,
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
      <input name="name" placeholder="Name" className="w-full mb-3 border p-2" />
      <input name="email" placeholder="Email" className="w-full mb-3 border p-2" />
      <input name="password" type="password" placeholder="Password" className="w-full mb-3 border p-2" />
      <button className="w-full bg-black text-white py-2">Register</button>
    </form>
  );
}
