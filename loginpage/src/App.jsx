// File: src/App.jsx
import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-white to-blue-100 px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        className="w-full max-w-md p-8 bg-white rounded-3xl shadow-lg sm:p-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-800 mb-1"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Welcome back!
        </motion.h2>

        <motion.h3
          className="text-2xl font-semibold text-center text-gray-600 mb-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Bangla Market
        </motion.h3>

        <motion.p
          className="text-center text-sm text-gray-500 mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Nice to see you again!
        </motion.p>

        <form className="space-y-5">
          <motion.input
            type="text"
            placeholder="Email or phone number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          />

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-xl cursor-pointer text-gray-500 hover:text-gray-800"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </motion.div>

          <motion.div
            className="flex items-center justify-between text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="form-checkbox h-4 w-4 text-green-600 rounded"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-green-600 hover:underline">
              Forgot password?
            </a>
          </motion.div>

          <motion.button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300 shadow-md"
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 0.8 }}
          >
            Login
          </motion.button>
        </form>

        <motion.p
          className="mt-8 text-center text-sm text-gray-500"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          Don’t have an account?{" "}
          <a href="#" className="text-green-600 font-semibold hover:underline">
            Get Started
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}
