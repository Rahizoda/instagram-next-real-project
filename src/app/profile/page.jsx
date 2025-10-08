"use client";

import useHome from "@/store/pages/home/store";
import useProfile from "@/store/pages/profile/profile/store";
import {
  CameraAltOutlined,
  GridOn,
  BookmarkBorder,
  AccountBox,
  Settings,
} from "@mui/icons-material";
import { Button, Modal } from "antd";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

import Loader from "@/loader";
import { useRouter } from "next/navigation";
import useUserChatStore from "@/store/pages/chat/store";
import MyPostsGrid from "@/components/pages/profile/profile/GetMyPost";
import GetMyFavorite from "@/components/pages/profile/profile/GetMyFavorite";
import StoryWievPf from "@/components/pages/profile/profile/StoryWievPf";

export default function Profile() {
  const { getProfile, profile, unuserFollow } = useHome();
  const { postUserChat } = useUserChatStore();
  const {
    getMyPost,
    myPost,
    getFollowing,
    following,
    getFollowers,
    followers,
    getFavoritePost,
    favoritePost,
  } = useProfile();
  const decode = jwtDecode(localStorage.getItem("accessToken"));

  const [open, setOpen] = useState(false);
  const [openFl, setOpenFl] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("posts");
  const router = useRouter();

  const showLoadingFollowers = () => {
    setOpenFl(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };
  useEffect(() => {
    getMyPost();
    getFavoritePost();
  }, [getMyPost]);

  const showLoading = () => {
    setOpen(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    getProfile(decode.sid);
  }, [getProfile]);


  return (
    <>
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
                    Unfollowing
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
          {followers.length === 0 ? (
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
                      className="w-10 h-10 rounded-[50%] object-cover"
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
                    Unfollowing
                  </button>
                </li>
              ))
          )}
        </ul>
      </Modal>

      <div className="w-full flex flex-col items-center">
        {/* Header info */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:space-x-10 space-y-6 md:space-y-0 mt-10 px-4">
          {/* Avatar */}
          <img
            src={
              profile?.data?.avatar ||
              "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
            }
            alt="avatar"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-gray-700 shadow-md"
          />

          {/* Profile Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
            {/* Username & Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
              <span className="text-lg md:text-xl font-semibold">
                {profile?.data?.userName}
              </span>
              <button
                onClick={() => router.push("/setting")}
                className="bg-white dark:bg-neutral-800 text-xs md:text-sm px-3 py-1 rounded font-medium hover:bg-neutral-700 transition"
              >
                Edit Profile
              </button>
              <button className="bg-white dark:bg-neutral-800 text-xs md:text-sm px-3 py-1 rounded font-medium hover:bg-neutral-700 transition">
                Archive
              </button>
              <button className="hover:text-gray-300">
                <Settings fontSize="small" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex justify-center md:justify-start space-x-6 text-sm mt-4 text-gray-600">
              <span>{profile?.data?.postCount} posts</span>
              <span
                onClick={() => {
                  getFollowers(decode.sid);
                  localStorage.setItem("decodeSid", decode.sid);
                  showLoadingFollowers();
                }}
                className="cursor-pointer hover:underline"
              >
                {profile?.data?.subscribersCount} followers
              </span>
              <span
                onClick={() => {
                  getFollowing(decode.sid);
                  localStorage.setItem("decodeSid", decode.sid);
                  showLoading();
                }}
                className="cursor-pointer hover:underline"
              >
                {profile?.data?.subscriptionsCount} following
              </span>
            </div>

            {/* Name */}
            <span className="mt-2 text-sm font-medium text-gray-700">
              {profile?.data?.firstName}
            </span>
          </div>
        </div>

        <div className="">
          <StoryWievPf />
        </div>

        {/* Tabs */}
        <div className="border-t border-neutral-800 mt-10 w-full md:w-[900px] flex flex-wrap justify-center gap-6 text-xs md:text-sm font-semibold tracking-wide">
          {["posts", "saved", "tagged"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center px-4 py-3 ${
                activeTab === tab
                  ? "border-t-2 "
                  : "text-gray-400"
              }`}
            >
              {tab === "posts" && <GridOn fontSize="small" className="mr-1" />}
              {tab === "saved" && (
                <BookmarkBorder fontSize="small" className="mr-1" />
              )}
              {tab === "tagged" && (
                <AccountBox fontSize="small" className="mr-1" />
              )}
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-20">
          {activeTab === "posts" &&
            (myPost.length == 0 ? (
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
              </>
            ) : (
              <>
                <MyPostsGrid myPost={myPost} />
              </>
            ))}

          {activeTab === "saved" &&
            (favoritePost.length == 0 ? (
              <>
                <div className="w-20 h-20 flex items-center justify-center border-2 border-gray-500 rounded-full">
                  <BookmarkBorder
                    fontSize="large"
                    className="text-gray-400 text-5xl"
                  />
                </div>
                <h2 className="mt-6 text-lg font-semibold ">Save</h2>
                <p className="text-gray-400 text-sm mt-2">
                  Save photos and videos that you want to see again.
                </p>
              </>
            ) : (
              <GetMyFavorite favoritePost={favoritePost} />
            ))}

          {activeTab === "tagged" && (
            <>
              <div className="w-20 h-20 flex items-center justify-center border-2 border-gray-500 rounded-full">
                <AccountBox
                  fontSize="large"
                  className="text-gray-400 text-5xl"
                />
              </div>
              <h2 className="mt-6 text-lg font-semibold ">Photos of You</h2>
              <p className="text-gray-400 text-sm mt-2">
                When people tag you in photos, they will appear here.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
