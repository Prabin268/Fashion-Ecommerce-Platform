import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      let response;

      if (currentState === "Sign Up") {
        response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });
      } else {
        response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
      }

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        toast.success(
          currentState === "Login"
            ? "Login Successful!"
            : "Account Created Successfully!"
        );
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {currentState}
          </h2>
          <p className="text-gray-500 mt-2">
            {currentState === "Login"
              ? "Welcome back! Please login."
              : "Create your new account."}
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-5">

          {currentState !== "Login" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none transition duration-300 focus:ring-2 focus:ring-black focus:border-black"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none transition duration-300 focus:ring-2 focus:ring-black focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none transition duration-300 focus:ring-2 focus:ring-black focus:border-black"
            />
          </div>

          {currentState === "Login" && (
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-gray-600 hover:text-black transition"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-xl font-semibold text-lg hover:bg-gray-800 transition duration-300 hover:shadow-lg"
          >
            {currentState === "Login" ? "Sign In" : "Create Account"}
          </button>

          <div className="text-center text-sm text-gray-600">
            {currentState === "Login" ? (
              <>
                Don't have an account?{" "}
                <span
                  onClick={() => setCurrentState("Sign Up")}
                  className="font-semibold text-black cursor-pointer hover:underline"
                >
                  Sign Up
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setCurrentState("Login")}
                  className="font-semibold text-black cursor-pointer hover:underline"
                >
                  Login
                </span>
              </>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;