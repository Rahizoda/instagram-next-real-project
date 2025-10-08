"use client";

import * as React from "react";
import { IntersNoe } from "@/store/pages/explore/stroe";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ChatBubbleOutlineTwoToneIcon from "@mui/icons-material/ChatBubbleOutlineTwoTone";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import useHome from "@/store/pages/home/store";

export default function Explore() {
  const { dataPost, getPost, folowUser, ComitUser, isFolowUser } = IntersNoe();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    getPost().finally(() => setLoading(false));
  }, []);

  const [open, setOpen] = React.useState(false);
  const [commentModalOpen, setCommentModalOpen] = React.useState(false); // New state for comment modal
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [muted, setMuted] = React.useState(true);
  const [follow, setFollow] = React.useState(false);
  const [comment, setComment] = React.useState("");

  // Локальное состояние для синхронных обновлений
  const [localDataPost, setLocalDataPost] = React.useState([]);
  const [pendingLikes, setPendingLikes] = React.useState(new Set());
  const [pendingComments, setPendingComments] = React.useState(new Set());

  // Синхронизируем локальное состояние с данными из стора
  React.useEffect(() => {
    if (dataPost) {
      setLocalDataPost(dataPost);
    }
  }, [dataPost]);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "95%",
    maxWidth: 1200,
    height: "80vh",
    bgcolor: "#f8f8f8",
    boxShadow: 24,
    borderRadius: 12,
    overflow: "hidden",
    display: "flex",
  };

  const commentModalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "95%",
    maxWidth: 600,
    height: "60vh",
    bgcolor: "white",
    boxShadow: 24,
    borderRadius: 12,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  };

  const handleOpen = (index, isSub) => {
    setOpen(true);
    setCurrentIndex(index);
    setFollow(isSub);
  };

  const handleCommentModalOpen = (index, isSub) => {
    setCommentModalOpen(true);
    setCurrentIndex(index);
    setFollow(isSub);
  };

  const handleClose = () => setOpen(false);
  const handleCommentModalClose = () => setCommentModalOpen(false);
  const handlePrev = () => setCurrentIndex(prev => (prev > 0 ? prev - 1 : localDataPost.length - 1));
  const handleNext = () => setCurrentIndex(prev => (prev < localDataPost.length - 1 ? prev + 1 : 0));

  const handleComit = async (e, id) => {
    e.preventDefault();
    if (comment) {
      const tempCommentId = `temp-comment-${Date.now()}`;
      const newComment = {
        commentId: tempCommentId,
        comment: comment,
        userImage: "",
        userName: "You",
        isPending: true
      };

      // Обновляем локальное состояние
      setLocalDataPost(prev => prev.map(post =>
        post.postId === id
          ? {
            ...post,
            comments: [...(post.comments || []), newComment],
            commentCount: (post.commentCount || 0) + 1
          }
          : post
      ));

      setPendingComments(prev => new Set([...prev, tempCommentId]));
      setComment("");

      // Добавляем задержку (например, 1 секунда)
      await new Promise(resolve => setTimeout(resolve, 1000));

      try {
        await ComitUser({ postId: id, comment });
        // После успешного запроса убираем pending статус
        setLocalDataPost(prev => prev.map(post =>
          post.postId === id
            ? {
              ...post,
              comments: post.comments.map(c =>
                c.commentId === tempCommentId
                  ? { ...c, isPending: false }
                  : c
              )
            }
            : post
        ));
      } catch (error) {
        console.error("Ошибка при добавлении комментария:", error);
        // В случае ошибки откатываем изменения
        setLocalDataPost(prev => prev.map(post =>
          post.postId === id
            ? {
              ...post,
              comments: post.comments.filter(c => c.commentId !== tempCommentId),
              commentCount: Math.max(0, (post.commentCount || 0) - 1)
            }
            : post
        ));
      } finally {
        setPendingComments(prev => {
          const newSet = new Set(prev);
          newSet.delete(tempCommentId);
          return newSet;
        });
      }
    }
  };

  const currentPost = localDataPost?.[currentIndex];

  const { postLike } = useHome();

  const handleLike = async (postId) => {
    const post = localDataPost.find(p => p.postId === postId);
    if (!post) return;

    const wasLiked = post.postFavorite;
    const newLikeCount = wasLiked
      ? Math.max(0, (post.postLikeCount || 0) - 1)
      : (post.postLikeCount || 0) + 1;

    setLocalDataPost(prev => prev.map(p =>
      p.postId === postId
        ? {
          ...p,
          postFavorite: !wasLiked,
          postLikeCount: newLikeCount
        }
        : p
    ));

    setPendingLikes(prev => new Set([...prev, postId]));

    try {
      await postLike(postId);
    } catch (err) {
      console.error("Ошибка при лайке:", err);
      setLocalDataPost(prev => prev.map(p =>
        p.postId === postId
          ? {
            ...p,
            postFavorite: wasLiked,
            postLikeCount: post.postLikeCount
          }
          : p
      ));
    } finally {
      setPendingLikes(prev => {
        const newSet = new Set(prev);
        newSet.delete(postId);
        return newSet;
      });
    }
  };

  const handleFollow = async (userId) => {
    const newFollowState = !follow;
    setFollow(newFollowState);
    try {
      await folowUser(userId);
    } catch (error) {
      console.error("Ошибка при подписке:", error);
      setFollow(!newFollowState);
    }
  };
  const isHandleFollow = async (userId) => {
    const newFollowState = !follow;
    setFollow(newFollowState);
    try {
      await isFolowUser(userId);
    } catch (error) {
      console.error("Ошибка при подписке:", error);
      setFollow(!newFollowState);
    }
  };

  console.log("currentPost",currentPost);


  return (
    <div className="w-full px-2 sm:px-4 mx-auto">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-gray-300 dark:bg-gray-700 rounded-lg h-48 xl:h-60"
            ></div>
          ))
          : localDataPost?.map((e, i) => (
            <div
              key={e?.postId}
              onClick={() => handleOpen(i, e?.isSubscriber)}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-sm h-48 xl:h-60"
            >
              <video
                src={`http://37.27.29.18:8003/images/${e?.images}`}
                className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-75"
                autoPlay
                muted
                loop
              />
              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity text-white">
                <div className="flex items-center gap-1 text-sm lg:text-lg">
                  <FavoriteIcon />
                  <span>
                    {pendingLikes.has(e.postId)
                      ? e.postFavorite
                        ? (e.postLikeCount || 0) - 1
                        : (e.postLikeCount || 0) + 1
                      : e.postLikeCount
                    }
                  </span>
                </div>
                <div
                  className="flex items-center gap-1 text-sm lg:text-lg"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering handleOpen
                    if (window.innerWidth < 640) { // sm breakpoint
                      handleCommentModalOpen(i, e?.isSubscriber);
                    }
                  }}
                >
                  <ChatBubbleOutlineTwoToneIcon />
                  <span>{e?.commentCount}</span>
                </div>
              </div>
            </div>
          ))}
      </div>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 text-white bg-black/30 px-2 py-1 rounded-full hover:bg-black/50 transition"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 text-white bg-black/30 px-2 py-1 rounded-full hover:bg-black/50 transition"
          >
            Next
          </button>
          <button
            onClick={handleClose}
            sx={{ position: "absolute", top: 10, right: 2, zIndex: "10" }}
            className="xl:absolute sm:hidden top-2 right-2 z-10 text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition"
          >
            Close
          </button>

          {currentPost && (
            <div className="flex w-full h-full">
              <div className="w-full xl:w-2/3 h-full relative">
                <video
                  src={`http://37.27.29.18:8003/images/${currentPost?.images}`}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted={muted}
                  onClick={() => setMuted(!muted)}
                />
                <div className="absolute top-3 left-3 text-white">
                  {muted ? <VolumeOffIcon /> : <VolumeUpIcon />}
                </div>
              </div>

              <div className="hidden xl:flex xl:w-1/3 h-full bg-white dark:bg-gray-800 flex flex-col">
                <div className="flex items-center gap-3 p-3 border-b">
                  <img
                    src={`http://37.27.29.18:8003/images/${currentPost?.userImage}`}
                    className="w-10 h-10 rounded-full"
                  />
                  <span className="font-medium">{currentPost?.userName}</span>
                  {
                    follow ?
                    <Button
                    onClick={() => isHandleFollow(currentPost?.userId)}
                    disabled={pendingLikes.has(currentPost.postId)}
                  >
                    Unfollow
                  </Button>
                    :
                    <Button
                    onClick={() => handleFollow(currentPost?.userId)}
                    disabled={pendingLikes.has(currentPost.postId)}
                  >
                    Follow
                  </Button>
               }


                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2" style={{ scrollbarColor: "transparent transparent" }}>
                  {currentPost.comments?.map((c, i) => (
                    <div key={c.commentId || i} className="flex items-start gap-2">
                      <img
                        src={`http://37.27.29.18:8003/images/${c?.userImage}`}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className={`${c.isPending ? 'opacity-70' : ''}`}>
                        <p className="font-semibold text-sm">{c?.userName}</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {c?.comment}
                          {c.isPending && " (Отправка...)"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-sm">
                    {currentPost.postFavorite ? (
                      <FavoriteIcon
                        className="cursor-pointer text-red-500"
                        onClick={() => handleLike(currentPost.postId)}
                      />
                    ) : (
                      <FavoriteBorderOutlinedIcon
                        className="cursor-pointer"
                        onClick={() => handleLike(currentPost.postId)}
                      />
                    )}
                    <span>
                      {pendingLikes.has(currentPost.postId)
                        ? currentPost.postFavorite
                          ? (currentPost.postLikeCount || 0) - 1
                          : (currentPost.postLikeCount || 0) + 1
                        : currentPost.postLikeCount
                      }
                      Likes
                    </span>
                  </div>
                  <form onSubmit={(ev) => handleComit(ev, currentPost?.postId)} className="flex gap-2">
                    <input
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 border rounded px-2 py-1 text-sm outline-none"
                      disabled={pendingComments.size > 0}
                    />
                    <Button
                      type="submit"
                      size="small"
                      disabled={!comment || pendingComments.size > 0}
                    >
                      {pendingComments.size > 0 ? "Sending..." : "Save"}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </Box>
      </Modal>

      <Modal open={commentModalOpen} onClose={handleCommentModalClose}>
        <Box sx={commentModalStyle}>
          {currentPost && (
            <div className="flex flex-col h-full bg-white dark:bg-gray-800">
              <div className="flex items-center gap-3 p-3 border-b">
                <img
                  src={`http://37.27.29.18:8003/images/${currentPost?.userImage}`}
                  className="w-10 h-10 rounded-full"
                />
                <span className="font-medium">{currentPost?.userName}</span>
                <Button
                  onClick={() => handleFollow(currentPost?.userId)}
                  disabled={pendingLikes.has(currentPost.postId)}
                >
                  {follow ? "Unfollow" : "Follow"}
                </Button>
                <button
                  onClick={handleCommentModalClose}
                  className="ml-auto text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  Close
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2" style={{ scrollbarColor: "transparent transparent" }}>
                {currentPost.comments?.map((c, i) => (
                  <div key={c.commentId || i} className="flex items-start gap-2">
                    <img
                      src={`http://37.27.29.18:8003/images/${c?.userImage}`}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className={`${c.isPending ? 'opacity-70' : ''}`}>
                      <p className="font-semibold text-sm">{c?.userName}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {c?.comment}
                        {c.isPending && " (Отправка...)"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t flex flex-col gap-2">
                <div className="flex items-center gap-1 text-sm">
                  {currentPost.postFavorite ? (
                    <FavoriteIcon
                      className="cursor-pointer text-red-500"
                      onClick={() => handleLike(currentPost.postId)}
                    />
                  ) : (
                    <FavoriteBorderOutlinedIcon
                      className="cursor-pointer"
                      onClick={() => handleLike(currentPost.postId)}
                    />
                  )}
                  <span>
                    {pendingLikes.has(currentPost.postId)
                      ? currentPost.postFavorite
                        ? (currentPost.postLikeCount || 0) - 1
                        : (currentPost.postLikeCount || 0) + 1
                      : currentPost.postLikeCount
                    }
                    Likes
                  </span>
                </div>
                <form onSubmit={(ev) => handleComit(ev, currentPost?.postId)} className="flex gap-2">
                  <input
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 border rounded px-2 py-1 text-sm outline-none"
                    disabled={pendingComments.size > 0}
                  />
                  <Button
                    type="submit"
                    size="small"
                    disabled={!comment || pendingComments.size > 0}
                  >
                    {pendingComments.size > 0 ? "Sending..." : "Save"}
                  </Button>
                </form>
              </div>
            </div>
          )}
        </Box>
      </Modal>
    </div>
  );
}
