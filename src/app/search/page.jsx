"use client";

import useHome from '@/store/pages/home/store';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const SearchPage = () => {
  const { getUsers, users, userFollow  } = useHome();
  const router = useRouter()
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const handleSearch = () => {
    const filtered = users.filter(item =>
      item.userName?.toLowerCase().includes(query.toLowerCase().trim())
    );
    setResults(filtered);
  };



  const toggleFollow = (userId) => {
    userFollow(userId);
    setResults(prev =>
      prev.map(user =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  
  return (
    <div className="w-[400px] border border-gray-700 h-full p-4 fixed top-0 left-[50px] ">
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          handleSearch()
        }}
        
        type="text"
        placeholder="Search users..."
        className="border border-gray-500 rounded-full px-4 py-2 w-full  placeholder-gray-400"
      />

      <div className="mt-4 overflow-auto max-h-[calc(100vh-150px)] space-y-3">
        {results.length === 0 && query.length === 0 && (
          <p className="text-gray-500 text-sm">Start typing to search users</p>
        )}

        {results.length == 0 && query.length > 0 && (
          <p className="text-gray-500 text-sm">No users found</p>
        )}

        {results.map((item, index) => (
          <li key={index} className="flex items-center justify-between">
            <div onClick={()=>router.push(`/infouserbyid/${item.id}`)}  className="flex items-center space-x-3">
              <img
                src={item.avatar?
                `http://37.27.29.18:8003/images/${item.avatar}` :
                "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
              }
                alt="avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <span className="font-medium text-sm">
                  {item.userName || "No username"}
                </span>
                <span className="text-xs text-gray-500">
                  {item?.fullName || ""}
                </span>
              </div>
            </div>
            <button
              onClick={() => toggleFollow(item.id)}
              className="text-sm font-semibold px-3 py-1 bg-neutral-800 hover:bg-neutral-700 rounded-md text-white"
            >
              {item.isFollowing ? "Unfollow" : "Follow"}
            </button>
          </li>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
