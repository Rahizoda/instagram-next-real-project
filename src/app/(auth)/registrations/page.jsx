"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axiosRequest from "@/lib/axiosRequest";
import { Button, TextField } from "@mui/material";
import { motion } from "framer-motion";

export default function Registration() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    userName: "",
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);
  
   
  
    const itemVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axiosRequest.post("Account/register", formData);
      if (data.statusCode === 200) {
        setLoading(true);
  
        setTimeout(() => {
        setLoading(false);
        alert("✅ Logged in!");
      }, 1500);
        router.push("/");
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>

      <div className="flex w-full md:gap-[40px]  justify-around items-center">
        <div className="hidden md:block w-[400px]">
          <img className="w-[400px] h-[600px]" src="/locales/Frame 241.png" alt="Instagram" />
        </div>
        <div className="flex w-[400px] flex-col h-[590px] border border-gray-300 rounded-xl items-center  p-10">
          <img className="w-[226px] h-[56px]" src="/locales/Frame 168.png" alt="Instagram" />
          <form action="" className="w-[350px] mt-5 space-y-3" onSubmit={handleSubmit} onChange={handleChange}>
            <TextField fullWidth name="userName" label="Username" variant="outlined" /> <br /><br />
            <TextField fullWidth name="fullName" label="Full Name" variant="outlined" /> <br /><br />
            <TextField fullWidth name="email" label="Email" variant="outlined" /> <br /><br />
            <TextField fullWidth name="password" label="Password" variant="outlined" type="password" /> <br /><br />
            <TextField fullWidth name="confirmPassword" label="Confirm Password" variant="outlined" type="password" /> <br /><br />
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
          <span className="text-center p-[10px] w-full">Have an account? <a className="text-blue-600" href="/login">Log in</a></span>
        </div>
      </div>
    </>
  );
}
