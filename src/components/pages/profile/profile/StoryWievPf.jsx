"use client";

import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add"; // барои Add Story
import useHome from "@/store/pages/home/store";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { TextField } from "@mui/material";
import StoryPrewPf from "./StoryPrewPf";
import { jwtDecode } from "jwt-decode";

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

const StoryWievPf = () => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedStories, setSelectedStories] = useState([]);
  const { getStories, dataStories, addStories } = useHome();
  console.log(dataStories);
  const decode = jwtDecode(localStorage.getItem("accessToken"));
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

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    addStories(formData);
    handleClose();
  }

  return (
    <>
      <div className=" w-[400px] md:w-[500px]  mx-auto mt-6 flex flex-col gap-4">
        <React.Fragment>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="child-modal-title"
            aria-describedby="child-modal-description"
          >
            <Box sx={{ ...style, width: 400 }}>
              <form
                action=""
                onSubmit={handleSubmit}
                encType="multipart/form-data"
              >
                <label htmlFor="image">Upload Image</label> <br />
                <br />
                <TextField fullWidth type="file" name="image" /> <br />
                <br />
                <Button type="submit">Add stories</Button>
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

          {dataStories
            .filter((el) => el.userId == decode.sid)
            .map((user) => (
              <div key={user.userId} className="flex items-center gap-3">
                {user.stories?.map((story, idx) => {
                  const fileName = story.fileName || "";
                  const ext = fileName.split(".").pop().toLowerCase();
                  const isVideo = ["mp4", "mov", "avi", "webm", "mkv"].includes(
                    ext
                  );

                  const fileUrl = fileName
                    ? isVideo
                      ? `http://37.27.29.18:8003/images/${fileName}`
                      : `http://37.27.29.18:8003/images/${fileName}`
                    : null;

                  return (
                    <div
                      key={idx}
                      onClick={() => handleClick({ ...user, stories: [story] })}
                      style={{
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          width: "66px",
                          height: "66px",
                          borderRadius: "50%",
                          padding: "2px",
                          background:
                            "linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                        }}
                      >
                        {fileUrl ? (
                          isVideo ? (
                            <video
                              src={fileUrl}
                              style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                                objectFit: "cover",
                              }}
                              muted
                              loop
                              autoPlay
                              playsInline
                            />
                          ) : (
                            <img
                              src={fileUrl}
                              alt={user.userName}
                              style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                                border: "2px solid #000",
                                objectFit: "cover",
                              }}
                            />
                          )
                        ) : (
                          <img
                            src="https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png"
                            alt="default"
                            style={{
                              width: "100%",
                              height: "100%",
                              borderRadius: "50%",
                              border: "2px solid #000",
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
                  );
                })}
              </div>
            ))}
        </div>

        {viewerOpen && (
          <StoryPrewPf
            stories={selectedStories}
            onClose={() => setViewerOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default StoryWievPf;
