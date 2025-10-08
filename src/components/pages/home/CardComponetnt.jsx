"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteOutlinedIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import useHome from "@/store/pages/home/store";
import { Drawer, Space } from "antd";
import EmojiPicker from "emoji-picker-react";
import DeleteIcon from "@mui/icons-material/Delete";
import { jwtDecode } from "jwt-decode";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ShareModal from "./ShareModal";
import { useRouter } from "next/navigation";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  borderRadius: "30px",
  textAlign: "center",
  backgroundColor: "black",
  color: "white",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const styles = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mt: 2,
  width: "100%",
  borderBottom: "1px solid gray",
  padding: "10px 0px",
};

export default function RecipeReviewCard({ post }) {
  const {
    getProfile,
    unuserFollow,
    userFollow,
    postLike,
    postComent,
    deleteComent,
    postFavorite,
  } = useHome();
  const [expanded, setExpanded] = React.useState(false);
  const [followingMap, setFollowingMap] = React.useState({});
  const [currentUserId, setCurrentUserId] = React.useState(null);
  const router = useRouter()
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const [isLiked, setIsLiked] = React.useState(false);
  const handleLikeToggle = () => {
    setIsLiked((prev) => !prev);
  };

  React.useEffect(() => {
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

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [comment, getComents] = React.useState([]);

  const showDrawer = () => {
    setOpenDrawer(true);
  };

  const onClose = () => {
    setOpenDrawer(false);
  };

  const [text, setText] = React.useState("");
  const [showEmoji, setShowEmoji] = React.useState(false);
  const decode = jwtDecode(localStorage.getItem("accessToken"));

  const handleSend = async () => {
    if (!text.trim()) return;

    try {
      await postComent({ postId: post.postId, comment: text });
      getComents((prev) => [
        ...prev,
        {
          userName: "You",
          comment: text,
          dateCommented: new Date().toLocaleString(),
          userImage: null,
          postCommentId: Date.now(),
          userId: decode.sid,
        },
      ]);

      setText("");
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };

  const [commentLikes, setCommentLikes] = React.useState({});
  const toggleCommentLike = (commentId) => {
    setCommentLikes((prevLikes) => ({
      ...prevLikes,
      [commentId]: !prevLikes[commentId],
    }));
  };

  const [isFavorited, setIsFavorited] = React.useState(false);
  const handleFavoriteToggle = () => {
    setIsFavorited((prev) => !prev);
    postFavorite(post.postId);
  };

  const delComent = (comment) => {
    if (decode.sid == comment.userId) {
      deleteComent(comment.postCommentId);

      getComents((prev) =>
        prev.filter((com) => com.postCommentId !== comment.postCommentId)
      );
    }
  };

  const handleEmojiClick = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
  };
    const [isOpenShare, setIsOpenShare] = React.useState(false);

  return (
    <>
      {isOpenShare && <ShareModal  onClose={() => setIsOpenShare(false)} />}
      <Drawer
        className="pb-[50px]"
        title=" Comment"
        width={500}
        onClose={onClose}
        open={openDrawer}
        extra={<Space></Space>}
      >
        <div className="w-full max-w-md mx-auto px-4 py-3">
          {comment.map((comment, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 py-2 border-b border-gray-400 last:border-none"
            >
              {/* Avatar */}
              <img
                onClick={()=>router.push(`/infouserbyid/${comment.id}`)} 
                src={
                  comment.userImage
                    ? `http://37.27.29.18:8003/images/${comment.userImage}`
                    : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                }
                alt={comment.userName}
                className="w-10 h-10 rounded-full object-cover"
              />

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold mr-2">{comment.userName}</span>
                  {comment.comment}
                </p>
                <span className="text-xs text-gray-400">
                  {comment.dateCommented}
                </span>
              </div>

              {/* Like button */}
              <button
                onClick={() => toggleCommentLike(comment.postCommentId)}
                className="text-gray-400 hover:text-red-500 text-sm"
              >
                {commentLikes[comment.postCommentId] ? (
                  <FavoriteIcon sx={{ color: "red" }} />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </button>

              <button
                onClick={() => {
                  delComent(comment);
                }}
                className="text-gray-400 hover:text-red-500 text-sm"
              >
                <DeleteIcon />
              </button>
            </div>
          ))}
        </div>

        <div className="fixed top-[90vh] z-30 right-5 bg-white w-full max-w-md mx-auto">
          {/* Emoji Picker (toggles when clicking 😊) */}
          {showEmoji && (
            <div className="absolute bottom-12 left-2 z-50 bg-black rounded-lg shadow-lg">
              <EmojiPicker
                theme="dark"
                onEmojiClick={handleEmojiClick}
                height={350}
                width={280}
              />
            </div>
          )}

          {/* Input bar */}
          <div className="px-3 py-2 flex items-center space-x-2 border-t border-gray-800 text-black border rounded-3xl">
            {/* Emoji button */}
            <button
              onClick={() => setShowEmoji((prev) => !prev)}
              className="text-gray-400 hover:text-gray-200"
            >
              <EmojiEmotionsOutlinedIcon />
            </button>

            {/* Input */}
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-transparent outline-none text- placeholder-gray-400"
            />

            {/* Post button */}
            <button
              onClick={handleSend}
              className="text-blue-500 font-semibold disabled:opacity-50"
              disabled={!text.trim()}
            >
              Post
            </button>
          </div>
        </div>
      </Drawer>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            sx={{
              fontWeight: "bold",
              color: "red",
              width: "100%",
              borderBottom: "1px solid gray",
              padding: "10px 0px",
            }}
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            Report
          </Typography>{" "}
          <hr className="border-white" />
          <Typography
            id="modal-modal-description"
            sx={{
              fontSize: "18px",
              color: "red",
              fontWeight: "bold",
              width: "100%",
              borderBottom: "1px solid gray",
              padding: "10px 0px",
            }}
          >
            <button
              className={`text-[14px] font-semibold ${
                followingMap[post.userId] ? "text-red-500" : "text-white"
              }`}
              onClick={() => {
                handleFollowClick(post.userId);
                setCurrentUserId(post.userId);
              }}
            >
              {followingMap[post.userId] ? "Unfollow" : "Follow"}
            </button>
          </Typography>{" "}
          <hr />
          <Typography id="modal-modal-description" sx={styles}>
            Add to Favorites
          </Typography>{" "}
          <hr />
          <Typography id="modal-modal-description" sx={styles}>
            Go to Post
          </Typography>{" "}
          <hr />
          <Typography id="modal-modal-description" sx={styles}>
            Share
          </Typography>{" "}
          <hr />
          <Typography id="modal-modal-description" sx={styles}>
            Copy Link
          </Typography>{" "}
          <hr />
          <Typography id="modal-modal-description" sx={styles}>
            Embed
          </Typography>{" "}
          <hr />
          <Typography
            onClick={handleClose}
            id="modal-modal-description"
            sx={{ mt: 2, cursor: "pointer" }}
          >
            Cancel
          </Typography>
        </Box>
      </Modal>
      <Card >
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
              {
                <img
                  onClick={()=>router.push(`/infouserbyid/${post.userId}`)} 
                  src={
                    post.userImage
                      ? `http://37.27.29.18:8003/images/${post.userImage}`
                      : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                  }
                  alt={post.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
              }
            </Avatar>
          }
          action={
            <IconButton onClick={handleOpen} aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          }
          title={post.userName}
          subheader="September 14, 2016"
        />
        {post.userImage &&
          (post.userImage.endsWith(".mp4") ? (
            <CardMedia component="div" sx={{ height: 300 }}>
              <video
                width="100%"
                height="100%"
                controls
                style={{ objectFit: "cover", borderRadius: "4px" }}
              >
                <source
                  src={`http://37.27.29.18:8003/images/${post.userImage}`}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </CardMedia>
          ) : (
            <CardMedia
              component="img"
              height="194"
              image={`http://37.27.29.18:8003/images/${post.userImage}`}
              alt={post.title || "Post media"}
            />
          ))}

        <CardActions disableSpacing>
          <div className="flex justify-between w-full px-4 py-3">
            <div className="flex space-x-4 text-2xl">
              <button
                onClick={() => {
                  postLike(post.postId);
                  setIsLiked(!isLiked);
                }}
                className="text-2xl transition-all duration-200"
              >
                {isLiked ? (
                  <FavoriteOutlinedIcon className="text-red-500" />
                ) : (
                  <FavoriteBorderIcon />
                )}
              </button>
              <button
                onClick={() => {
                  getComents(post.comments);
                  showDrawer();
                }}
              >
                <ChatBubbleOutlineOutlinedIcon />
              </button>
              <button onClick={() => {
                setIsOpenShare(true)
              }}>
                <SendOutlinedIcon />
              </button>
            </div>
          </div>
          <button
            onClick={handleFavoriteToggle}
            className="text-xl transition-all duration-200"
          >
            {isFavorited ? (
              <BookmarkIcon className="" />
            ) : (
              <BookmarkBorderOutlinedIcon />
            )}
          </button>
          <br /> <br />
        </CardActions>
        <CardContent>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            <div className="px-4 pb-4">
              <p className="text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={
                      post.userImage
                        ? `http://37.27.29.18:8003/images/${post.userImage}`
                        : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                    }
                    alt={post.userName}
                    className="w-[30px] rounded-full object-cover"
                  />
                  <p>{post.postLikeCount} likes</p>
                </div>
                <span className="text-gray-500">
                  View all {post.comments.length} comments
                </span>{" "}
                <br />
                <span className="text-black">{post.title}
                <ExpandMore
                  onClick={handleExpandClick}
                  aria-label="show more"
                >
                 ...
                </ExpandMore>
                  </span> <br />
              </p>
            </div>
          </Typography>
        </CardContent>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent>
            <Typography>{post.content}</Typography>
          </CardContent>
        </Collapse>
      </Card>
    </>
  );
}
