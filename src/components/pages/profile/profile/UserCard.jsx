import { useRouter } from "next/navigation";
import React from "react";

const UserCard = ({ user, onFollow, onRemove }) => {
  const router = useRouter()
  return (
    <div className="flex flex-col items-center min-w-40 p-3 border rounded-md shadow hover:shadow-md ">
      <button
        onClick={() => onRemove(user.id)}
        className="absolute top-1 right-1 text-gray-400 hover:text-gray-800"
      >
        ✕
      </button>

      <img
          onClick={()=> router.push(`/infouserbyid/${user.id}`)} 
        src={
         user.avatar ? `http://37.27.29.18:8003/images/${user.avatar}`:
          "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
        }
        alt={user.userName}
        className="w-16 h-16 rounded-full mb-2"
      />
      <div className="text-sm font-semibold">{user.userName}</div>
      <div className="text-xs text-gray-500 mb-2">{user.fullName}</div>

      <button
        onClick={() => onFollow(user.id)}
        className="text-blue-500 border border-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-50"
      >
        Follow
      </button>
    </div>
  );
};

export default UserCard;
