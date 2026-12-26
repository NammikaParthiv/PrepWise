import loginBG from "../assets/login.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axios.js";
import { notifyError, notifySuccess } from "../utils/notifications.js";
import AuthAppearanceControl from "./components/AuthAppearanceControl.jsx";
import PasswordField from "./components/PasswordField.jsx";

function Register() {
  const navigate = useNavigate();
  const [name,setName] = useState("");
  const [email, setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [opacity, setOpacity] = useState(50);

  const submitHandle = async (e)=>{
    e.preventDefault();
    try {
      const res = await axios.post("/api/user/register", {
        name,
        email,
        password,
      });
      notifySuccess(res.data.msg);
      navigate("/login");
    } catch (error) {
      notifyError(error.response?.data?.msg || "Registration failed");
    }
  }

  return (
    <>
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
        style={{
          backgroundImage: `url(${loginBG})`,
        }}
      >
        <div className="relative w-full sm:w-150">
        <div style={{ opacity: opacity / 100 }} className="bg-white h-130 w-full rounded-lg text-center flex flex-col justify-center items-center p-6">
          <h1 className="font-bold text-4xl mb-2 text-gray-900">Register</h1>
          <p className="mb-5 text-gray-900 font-semibold">Fill the following details</p>
          <form 
            onSubmit={submitHandle}
            className="flex flex-col space-y-6 justify-center items-center w-full"
          >
            <input
              type="text"
              placeholder="Username"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="border w-90 max-w-full font-semibold placeholder:text-black text-gray-900 border-gray-700 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="border w-90 max-w-full border-gray-700 placeholder:text-black text-gray-900 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="w-90 max-w-full">
              <PasswordField
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border w-full border-gray-700 placeholder:text-black text-gray-900 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="bg-green-600 text-white rounded px-7 py-3 mx-5 cursor-pointer font-semibold"
            >
              Register
            </button>
          </form>
          <p className="mt-3 text-gray-900">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 font-semibold">
              Login
            </a>
          </p>
        </div>
        <AuthAppearanceControl opacity={opacity} onChange={setOpacity} />
        </div>
      </div>
    </>
  );
}

export default Register;
