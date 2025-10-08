"use client";
import { useEffect, useState } from "react";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import ClearSharpIcon from "@mui/icons-material/ClearSharp";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import InsertLinkSharpIcon from "@mui/icons-material/InsertLinkSharp";
import MessageSharpIcon from "@mui/icons-material/MessageSharp";
import { message } from "antd";
import useHome from "@/store/pages/home/store";

export default function ShareModal({ onClose }) {
  const [search, setSearch] = useState("");
  const [messageApi, contextHolder] = message.useMessage();
 const {getUsers , users} = useHome()
 console.log(users);
 
 useEffect(()=>{
    getUsers()
 }, [getUsers])
  const key = "updatable";
  const openMessage = () => {
    messageApi.open({
      key,
      type: "loading",
      content: "Loading...",
    });
    setTimeout(() => {
      messageApi.open({
        key,
        type: "success",
        content: "Loaded!",
        duration: 2,
      });
    }, 2000);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    messageApi.success("🔗 Link copied!");
  };

  const filteredFriends = users.filter((f) =>
    f.userName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      {/* ВАЖНО: contextHolder */}
      {contextHolder}

      <div className="bg-neutral-900 w-[400px] max-h-[600px] rounded-2xl shadow-lg overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <h2 className="text-white font-semibold">Share</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <ClearSharpIcon />
          </button>
        </div>

        {/* Search */}
        <div className="p-3">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none"
          />
        </div>

        {/* Friends list */}
        <div className="flex-1 overflow-y-auto px-3 space-y-2">
          {filteredFriends.map((f) => (
            <div
              key={f.id}
              onClick={() => {
                openMessage();
                onClose();
              }}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-neutral-800 cursor-pointer"
            >
             <img
                  src={
                    f.userImage
                      ? `http://37.27.29.18:8003/images/${f.userImage}`
                      : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                  }
                  alt={f.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
              <span className="text-white text-sm">{f.userName}</span>
            </div>
          ))}
        </div>

        {/* Footer icons */}
        <div className="border-t border-neutral-800 p-3 flex justify-around">
          <button
            onClick={copyLink}
            className="flex flex-col items-center text-gray-300 hover:text-white"
          >
            <InsertLinkSharpIcon />
            <span className="text-xs mt-1">Copy link</span>
          </button>

          <button className="flex flex-col items-center text-gray-300 hover:text-white">
            <FacebookOutlinedIcon />
            <span className="text-xs mt-1">Facebook</span>
          </button>

          <button className="flex flex-col items-center text-gray-300 hover:text-white">
            <MessageSharpIcon />
            <span className="text-xs mt-1">Messenger</span>
          </button>

          <button className="flex flex-col items-center text-gray-300 hover:text-white">
            <EmailOutlinedIcon />
            <span className="text-xs mt-1">Email</span>
          </button>
        </div>
      </div>
    </div>
  );
}
