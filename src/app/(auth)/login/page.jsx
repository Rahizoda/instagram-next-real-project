"use client";

import axios from "axios";
import Image from "next/image";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import { useRouter } from "next/navigation";
import axiosRequest from "@/lib/axiosRequest";
import { TextField } from "@mui/material";
import { motion } from "framer-motion";
import { useState } from "react";
import Loader from "@/loader";

export default function Login() {
  const router = useRouter();
  async function loginFunc(userName, password) {
    try {
      const res = await axiosRequest.post("Account/login", {
        userName,
        password,
      });
      if (res.data.data) {
        localStorage.setItem("accessToken", res.data.data);
        router.push("/");
      }
      return res.data;
    } finally {
    }
  }
  const [loading, setLoading] = useState(false);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    let userName = e.target["userName"].value;
    let password = e.target["password"].value;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 2000);
    loginFunc(userName, password);
  };
  if (loading) {
    return <Loader />;
  }
  return (
    <>
      <>
        <div className="flex justify-around items-center">
          <Image
            src={"/locales/Frame 241.png"}
            width={400}
            height={800}
            alt="Instagram"
            className="hidden md:block w-[400px] h-[600px]"
          />
          <div>
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
              <div className="w-full max-w-sm p-8 bg-white border border-gray-200 rounded-lg shadow-md">
                {/* Logo */}
                <div className="flex flex-col w-[400px] justify-center mb-6"></div>
                <Image
                  className="w-[226px] h-[64px] m-auto  "
                  src={"/locales/Frame 168.png"}
                  width={400}
                  height={200}
                  alt="Instagram"
                />
                <br />
                <br />
                {/* Form */}
                <form onSubmit={handlesubmit} className="space-y-4">
                  <TextField
                    type="text"
                    label="Username"
                    name="userName"
                    className="w-full"
                  />{" "}
                  <br />
                  <br />
                  <TextField
                    type="text"
                    label="Password"
                    name="password"
                    className="w-full"
                  />{" "}
                  <br />
                  <br />
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    variants={itemVariants}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </motion.button>
                </form>

                {/* Forgot password */}
                <div className="mt-4 text-center">
                  <button className="text-sm text-blue-500 hover:underline">
                    Forgot password?
                  </button>
                </div>

                {/* Divider */}
                <div className="flex items-center my-6">
                  <hr className="flex-grow border-t border-gray-300" />
                  <span className="px-3 text-gray-400">OR</span>
                  <hr className="flex-grow border-t border-gray-300" />
                </div>

                {/* Social login */}
                <button className="w-full py-2 flex items-center justify-center border rounded-md hover:bg-gray-100 transition">
                  <FacebookOutlinedIcon />
                  Log in with Facebook
                </button>
                <p className="text-center p-[20px_0px] ">
                  Have an account?{" "}
                  <span
                    className="text-blue-500 cursor-pointer"
                    onClick={() => router.push("/registrations")}
                  >
                    Sing up
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
}
