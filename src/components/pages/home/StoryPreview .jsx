"use client";

import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add"; // барои Add Story
import useHome from "@/store/pages/home/store";
import StoryViewer from "./StoryViewer ";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { TextField } from "@mui/material";
import Post from "./PostComponent";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

const StoryPreview = () => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedStories, setSelectedStories] = useState([]);
  const { getStories, dataStories, addStories } = useHome();

  useEffect(() => {
    getStories();
  }, [getStories]);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = (user) => {
    if (!user.stories?.length) return;

    const formatted = user.stories.map((story) => ({
      url: `http://37.27.29.18:8003/images/${story.fileName}`,
      header: {
        heading: user.userName,
        subheading: new Date(story.createAt).toLocaleTimeString(),
        profileImage: user.userImage
          ? `http://37.27.29.18:8003/images/${user.userImage}`
          : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png",
      },
    }));

    setSelectedStories(formatted);
    setViewerOpen(true);
  };

  

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData()
    formData.append("Images", e.target["image"].files[0])
    addStories(formData)
    e.target.reset()
    setBase64Image("")
    handleClose()
  };

  const [imagePreview, setImagePreview] = useState(null);
  const [base64Image, setBase64Image] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setBase64Image(reader.result.split(",")[1]); // Base64 only
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div className=" w-[400px] md:w-[500px] mx-auto mt-6 flex flex-col gap-4">
        <React.Fragment>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="child-modal-title"
            aria-describedby="child-modal-description"
          >
            <Box sx={{ ...style, width: 400 }}>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <label htmlFor="image">Upload Image</label> <br />
                <TextField
                  fullWidth
                  type="file"
                  name="image"
                  onChange={handleImageChange}
                />{" "}
                <br />
                <br />
            
                <br />
                <br />
                <Button type="submit">Add stories</Button>
                <div style={{ marginTop: "20px" }}>
                  {imagePreview && (
                    <img src={imagePreview} alt="Preview" width="200" />
                  )}
                </div>
              </form>
            </Box>
          </Modal>
        </React.Fragment>
        <div
          className="text-black dark:text-white"
          style={{
            display: "flex",
            alignItems: "center",
            overflowX: "auto",
            scrollbarColor: "transparent transparent",
            padding: "12px",
            gap: "14px",
            borderBottom: "1px solid #1a1a1a",
          }}
        >
          <div onClick={() => handleOpen()} style={{ textAlign: "center" }}>
            <div
              style={{
                position: "relative",
                width: "66px",
                height: "66px",
              }}
            >
              <img
                src="https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                alt="Your Story"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  backgroundColor: "#0095f6",
                  borderRadius: "50%",
                  padding: "2px",
                  border: "2px solid #000",
                }}
              >
                <AddIcon style={{ fontSize: 16, color: "#000" }} />
              </div>
            </div>
            <div style={{ fontSize: "12px", marginTop: "4px" }}>Your Story</div>
          </div>

          {dataStories?.map((user) => (
            <div
              key={user.userId}
              onClick={() => handleClick(user)}
              style={{
                textAlign: "center",
                cursor: user.stories?.length ? "pointer" : "default",
              }}
            >
              <div
                style={{
                  width: "66px",
                  height: "66px",
                  borderRadius: "50%",
                  padding: "2px",
                  background: user.stories?.length
                    ? "conic-gradient(#feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5, #feda75)"
                    : "#333",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {user.stories?.[0]?.storyType === "video" ? (
                  <video
                    src={`http://37.27.29.18:8003/videos/${user.userImage[0]}`}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      border: "2px solid #fff",
                      objectFit: "cover",
                    }}
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    src={
                      user.userImage
                        ? `http://37.27.29.18:8003/images/${user.userImage}`
                        : "https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                    }
                    alt={user.userName}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      border: "2px solid #fff",
                      objectFit: "cover",
                    }}
                  />
                )}
              </div>
              <div style={{ fontSize: "12px", marginTop: "4px" }}>
                {user.userName.length > 10
                  ? `${user.userName.slice(0, 10)}...`
                  : user.userName}
              </div>
            </div>
          ))}
        </div>

        {viewerOpen && (
          <StoryViewer
            stories={selectedStories}
            onClose={() => setViewerOpen(false)}
          />
        )}
        <Post />
      </div>
    </>
  );
};

export default StoryPreview;
