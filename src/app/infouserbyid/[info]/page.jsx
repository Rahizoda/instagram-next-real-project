"use client";
import useHome from "@/store/pages/home/store";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import {
  AccountBox,
  BookmarkBorder,
  CameraAltOutlined,
  GridOn,
} from "@mui/icons-material";
import useProfile from "@/store/pages/profile/profile/store";
import { Button, Modal } from "antd";
import UserCard from "@/components/pages/profile/profile/UserCard";
import useUserChatStore from "@/store/pages/chat/store";
const dummyUsers = [
  {
    id: 1,
    username: "rahimovfariz",
    name: "rahimovfariz988@gmail.com",
    avatar: "",
  },
  { id: 2, username: "sadullo.6060", name: "Шукруллоев Саъдулло", avatar: "" },
  { id: 3, username: "murodali__005", name: "MUROD___000001", avatar: "" },
  { id: 4, username: "n_m_s_01", name: "", avatar: "" },
  { id: 5, username: "rohati.07", name: "Manu.", avatar: "" },
];

const page = () => {
  const userId = useParams();
  const router = useRouter();
  const { getProfile, profile, getUsers, users, unuserFollow, userFollow } =
    useHome();
  const { postUserChat , getUs } = useUserChatStore();
  const [open, setOpen] = useState(false);
  const [openFl, setOpenFl] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const { getFollowers, followers, getFollowing, following } = useProfile();
  const [activeTab, setActiveTab] = useState("posts");

  useEffect(() => {
    getProfile(userId.info);
    getFollowers(userId.info);
    getFollowing(userId.info);
    getUsers();
  }, [getProfile, getFollowing, getFollowers, getUsers]);
  const [userho, setUsers] = useState([]);

  const showLoadingFollowers = () => {
    setOpenFl(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const showLoading = () => {
    setOpen(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const [isFollowing, setIsFollowing] = useState(false);

  const handleClick = () => {
    if (!isFollowing) {
      userFollow(userId.info);
      getProfile(userId.info);
    } else {
      unuserFollow(userId.info);
      getProfile(userId.info);
    }

    setIsFollowing(!isFollowing);
  };
  console.log(profile);

  const handleFollow = (id) => {
    console.log(`Followed user with id: ${id}`);
  };

  const handleRemove = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div>
      <Modal
        title={<p>Following</p>}
        footer={
          <Button
            type="primary"
            onClick={() => {
              setLoading(true);
              getFollowing(decode.sid);
              getFollowing(decode.sid);
            }}
          >
            Reload
          </Button>
        }
        open={open}
        onCancel={() => setOpen(false)}
      >
        <input
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          className="w-full border mb-[20px] border-black rounded-2xl p-[3px_10px]"
          placeholder="search..."
          name=""
          id=""
        />

        <ul className="space-y-4 max-h-[400px] overflow-y-auto">
          {following.length === 0 ? (
            <li className="text-center text-gray-400">No followings</li>
          ) : (
            following
              .filter((el) =>
                el?.userShortInfo?.userName
                  .toLowerCase()
                  .includes(search.toLocaleLowerCase().trim())
              )
              .map((item, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      onClick={async () => {
                        await router.push(
                          `/chats/${item?.userShortInfo?.userId}`
                        );
                        postUserChat(item?.userShortInfo?.userId);
                      }}
                      src={
                        item.userShortInfo.userPhoto
                          ? `http://37.27.29.18:8003/images/${item?.userShortInfo?.userPhoto}`
                          : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                      }
                      alt="avatar"
                      className="w-10 h-10 cursor-pointer rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">
                        {item?.userShortInfo?.userName || "No username"}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item?.userShortInfo?.fullName || ""}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      unuserFollow(item?.userShortInfo?.userId);
                    }}
                    className="text-sm font-semibold px-3 py-1 bg-neutral-800 hover:bg-neutral-700 rounded-md text-white"
                  >
                    follow
                  </button>
                </li>
              ))
          )}
        </ul>
      </Modal>

      <Modal
        title={<p>Followers</p>}
        footer={
          <Button
            type="primary"
            onClick={() => {
              getFollowers(decode.sid);
            }}
          >
            Reload
          </Button>
        }
        open={openFl}
        onCancel={() => setOpenFl(false)}
      >
        <input
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          className="w-full border mb-[20px] border-black rounded-2xl p-[3px_10px]"
          placeholder="search..."
          name=""
          id=""
        />
        <ul className="space-y-4 max-h-[400px] overflow-y-auto">
          {followers.length == 0 ? (
            <li className="text-center text-gray-400">No followings</li>
          ) : (
            followers
              .filter((el) =>
                el?.userShortInfo?.userName
                  .toLowerCase()
                  .includes(search.toLocaleLowerCase().trim())
              )
              .map((item, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={
                        item.userShortInfo.userPhoto
                          ? `http://37.27.29.18:8003/images/${item?.userShortInfo?.userPhoto}`
                          : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                      }
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">
                        {item?.userShortInfo?.userName || "No username"}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item?.fullName || ""}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      unuserFollow(item?.userShortInfo?.userId);
                    }}
                    className="text-sm font-semibold px-3 py-1 bg-neutral-800 hover:bg-neutral-700 rounded-md text-white"
                  >
                    follow
                  </button>
                </li>
              ))
          )}
        </ul>
      </Modal>

      <div className="flex flex-col md:flex-row justify-center gap-[40px] items-center">
        <div>
          <img
            className="w-[200px] h-[200px] rounded-[50%]"
            src={
              profile?.data?.image
                ? `http://37.27.29.18:8003/images/${profile?.data?.image}`
                : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
            }
            alt=""
          />
        </div>
        <div>
          <div className="flex justify-center items-center gap-[10px] ">
            <h1 className="text-2xl">{profile?.data?.userName}</h1>
            <button
              onClick={() => {
                handleClick();
              }}
              className={`border rounded-xl p-[5px_10px] ${"bg-gray-300 border-gray-300 "}`}
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </button>
            <button
              onClick={async () => {
                try {
                  await postUserChat(userId.info); 
                  router.push("/chats/");
                  getUs()
                } catch (error) {
                  console.error("Failed to post chat:", error);
                  // Optionally show error to the user
                }
              }}
              className="border border-gray-300 rounded-xl p-[5px_10px] bg-gray-300"
            >

              Message
            </button>
            <button className="border border-gray-300 rounded-xl p-[5px_10px] bg-gray-300">
              <PersonAddOutlinedIcon />
            </button>
            <button className=" p-[5px_10px] font-bold ">...</button>
          </div>{" "}
          <br />
          <div className="flex justify-start items-center gap-[10px]">
            <p>{profile?.data?.postCount} post</p>
            <p
              onClick={() => {
                getFollowers(userId.info);
                localStorage.setItem("decodeSid", userId.info);
                showLoadingFollowers();
              }}
              className="cursor-pointer hover:underline"
            >
              {profile?.data?.subscribersCount} followers
            </p>
            <p
              onClick={() => {
                getFollowing(userId.info);
                localStorage.setItem("decodeSid", userId.info);
                showLoading();
              }}
              className="cursor-pointer hover:underline"
            >
              {profile?.data?.subscriptionsCount} following
            </p>
          </div>
        </div>
      </div>

      

      <div className="border-t border-neutral-800 mt-10 w-full md:w-[900px] m-auto flex flex-wrap justify-center gap-6 text-xs md:text-sm font-semibold tracking-wide">
        {["posts", "tagged"].map((tab) => (
          <button
            key={tab}
            
            onClick={() => setActiveTab(tab)}
            className={`flex items-center px-4 py-3 ${
              activeTab === tab ? "border-t-2 " : "text-gray-400"
            }`}
          >
            {tab === "posts" && <GridOn fontSize="small" className="mr-1" />}

            {tab === "tagged" && (
              <AccountBox fontSize="small" className="mr-1" />
            )}
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center py-20">
        {activeTab === "posts" && (
          <>
            <div className="w-20 h-20 flex items-center justify-center border-2 border-gray-500 rounded-full">
              <CameraAltOutlined
                fontSize="large"
                className="text-gray-400 text-5xl"
              />
            </div>
            <h2 className="mt-6 text-lg font-semibold ">Share Photos</h2>
            <p className="text-gray-400 text-sm mt-2">
              When you share photos, they will appear on your profile.
            </p>
            <button className="mt-4 text-blue-500 font-semibold hover:underline text-sm">
              Share your first photo
            </button>

            <div className="p-4">
              <div className="flex justify-between mb-3">
                <h2 className="text-lg font-semibold">Suggested for you</h2>
                <a href="#" className="text-sm text-blue-500 hover:underline">
                  See all
                </a>
              </div>

              <div
                style={{ scrollbarColor: "transparent transparent" }}
                className="flex overflow-x-auto  scrollbar-hide w-full sm:w-[380px] md:w-[700px] lg:w-[900px] space-x-4"
              >
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onFollow={handleFollow}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "tagged" && (
          <>
            <div className="w-20 h-20 flex items-center justify-center border-2 border-gray-500 rounded-full">
              <AccountBox fontSize="large" className="text-gray-400 text-5xl" />
            </div>
            <h2 className="mt-6 text-lg font-semibold ">Photos of You</h2>
            <p className="text-gray-400 text-sm mt-2">
              When people tag you in photos, they will appear here.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default page;
