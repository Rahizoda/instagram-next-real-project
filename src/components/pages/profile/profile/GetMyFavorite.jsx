import React from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PushPinIcon from "@mui/icons-material/PushPin";
import VideocamIcon from "@mui/icons-material/Videocam";

const GetMyFavorite = ({ favoritePost }) => {
  const isVideoFile = (filename) => {
    if (!filename) return false;
    const videoExtensions = ["mp4", "mov", "avi", "webm", "mkv"];
    const ext = filename.split(".").pop().toLowerCase();
    return videoExtensions.includes(ext);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[5px] w-full max-w-[900px] mx-auto">
      {favoritePost.map((el, i) => {
        const key = el.postId || i;
        const imgUrl = el.images?.length
          ? `http://37.27.29.18:8003/images/${el.images[0]}`
          : null;

        const videoUrl = el.images?.length
          ? `http://37.27.29.18:8003/images/${el.images[0]}`
          : null;

        const isVideo = isVideoFile(el.images?.[0]) || el.videos?.length > 0;

        return (
          <div
            key={key}
            className="relative group w-full aspect-square overflow-hidden bg-black"
          >
            {isVideo ? (
              <video
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                muted
                loop
                playsInline
                controls
              >
                <source src={videoUrl || imgUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={imgUrl}
                alt={el.userName || `Post ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            )}


            {el.pinned && (
              <div className="absolute top-2 right-2 text-white bg-black/60 p-1 rounded-full">
                <PushPinIcon fontSize="small" />
              </div>
            )}

            {/* Video icon */}
            {isVideo && (
              <div className="absolute top-2 left-2 text-white bg-black/60 p-1 rounded-md">
                <VideocamIcon fontSize="small" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default GetMyFavorite;
