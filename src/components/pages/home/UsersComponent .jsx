"use client";

import React, { useEffect, useState } from "react";
import {jwtDecode} from "jwt-decode";
import useHome from "@/store/pages/home/store";
import Loader from "./Loader";
import { useRouter } from "next/navigation";

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    padding: "8px 15px",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    objectFit: "cover",
    marginRight: 12,
  },
  textContainer: {
    flexGrow: 1,
  },
  username: {
    fontWeight: 600,
    fontSize: 14,
    color: "#262626",
  },
  subtext: {
    fontSize: 12,
    color: "#8e8e8e",
  },
};

const UsersComponent = () => {
  const {profile, getUsers, getProfile, users, loading, error, userFollow, unuserFollow } = useHome();
  const [followingMap, setFollowingMap] = useState({});
  const [currentUserId, setCurrentUserId] = useState(null);
  const router = useRouter()

  // Set current user ID from token
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setCurrentUserId(decoded.sid);
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  // Fetch users
  useEffect(() => {
    getUsers();
  }, [getUsers]);

  useEffect(() => {
    if (currentUserId) {
      getProfile(currentUserId);
    }
  }, [currentUserId, getProfile]);

  const handleFollowClick = (id) => {
    if (followingMap[id]) {
      unuserFollow(id);
    } else {
      userFollow(id);
    }
    setFollowingMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) return <Loader />;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
    <div className="hidden md:block   fixed top-0 right-0  h-[100%]" style={{ width: 320, marginTop: 20 }}>
      <div>
        {profile?.data && (
          <div style={styles.container}>
            <img
              src={profile.data.avatar?
                `http://37.27.29.18:8003/images/${profile.data.avatar}` :
                "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
              }
              alt={profile.data.userName}
              style={styles.avatar}
            />
            <div style={styles.textContainer}>
              <div style={styles.username}>{profile.data.userName}</div>
              <div style={styles.subtext}></div>
            </div>
            <button
              className="text-[14px] font-semibold text-blue-500"

            >
              Switch
            </button>
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "8px 20px",
          fontSize: 14,
          fontWeight: 600,
          color: "#8e8e8e",
        }}
      >
        <span>Suggested for you</span>
        <a href="#" style={{ fontWeight: 600, fontSize: 12 }}>
          See all
        </a>
      </div>

      {users.slice(0, 8).map((user) => {
         if (loading) return <Loader />;
        return (
          <div
              onClick={()=>router.push(`/infouserbyid/${user.id}`)} 
            key={user.id} style={styles.container}>
            <img
              src={user.avatar?
                `http://37.27.29.18:8003/images/${user.avatar}` :
                "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
              }
            alt={user.userName}
            style={styles.avatar}
          />
          <div style={styles.textContainer}>
            <div style={styles.username}>{user.userName}</div>
            <div style={styles.subtext}>{user.subtext}</div>
          </div>
          <button
            className={`text-[14px] font-semibold ${
              followingMap[user.id] ? "text-gray-500" : "text-blue-500"
            }`}
            onClick={() => handleFollowClick(user.id)}
          >
            {followingMap[user.id] ? "Unfollow" : "Follow"}
          </button>
        </div>
        )
      } 
        
      )}
    </div>
    </>
  );
};

export default UsersComponent;
