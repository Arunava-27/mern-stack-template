export default function Login() {
  return (
    <div className="bg-white p-6 rounded shadow w-80">
      <h2 className="text-xl mb-4">Login</h2>
      <input className="w-full border p-2 mb-3" placeholder="Email" />
      <input className="w-full border p-2 mb-3" placeholder="Password" />
      <button className="w-full bg-black text-white py-2">Login</button>
    </div>
  );
}
