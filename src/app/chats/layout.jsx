"use client"

import React, { useEffect, useState } from 'react'

import { message } from 'antd';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import { FindReplace, Search } from '@mui/icons-material';
import useUserChatStore from '@/store/pages/chat/store';
import { jwtDecode } from 'jwt-decode';
import { usePathname, useRouter } from 'next/navigation';
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Skeleton from '@mui/material/Skeleton';
import { Button } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Avatar } from '@mui/material';

const Layout = ({ children }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const success = () => {
    messageApi.open({
      type: 'success',
      content: 'uspeshno dobavleno v chat',
      duration: 2,
    });
  };


  const [token, setToken] = useState(null);
  const { getUs, dataUser, getAlUs, dataAl, postUserChat } = useUserChatStore();
  const router = useRouter()
  const pathname = usePathname();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 510);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) setToken(jwtDecode(accessToken));
    } catch (err) {
      console.error("Token decoding error:", err);
    }
  }, []);

  useEffect(() => {
    if (token) {
      getUs();
      getAlUs()
    }
  }, [token, getUs]);

  const hideSidebar = isMobile && pathname?.includes("/chats/");
  const activeChatId = pathname.split("/").pop();

  const [open, setOpen] = useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const [chatAdd, setChatAdd] = useState("")
  async function handleSubmit(e) {
    if (!chatAdd) {
      setChatAdd("")
    }
    e.preventDefault()
    await postUserChat(chatAdd)
    success()
    setChatAdd("")
  }

  const [val, setVal] = useState("")
  const [searchVal, setSearchVal] = useState("");

  console.log("dataUser", dataUser);


  return (
    <div className="flex h-screen dark:bg-black transition-colors duration-200 overflow-hidden">
      {contextHolder}
      <>
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >

          <form onSubmit={handleSubmit}>
            <DialogTitle id="alert-dialog-title" >
              {"add chat"}
            </DialogTitle>
            <input type="text"
              onChange={(e) => setSearchVal(e.target.value)}
              className='w-[80%] ml-[7%] border'
              placeholder='search' />
            <div className='max-h-[400px] xl:w-[300px] sm:w-[260px] overflow-y-auto' style={{ scrollbarColor: "transparent transparent " }}>
              <DialogContent>
                {dataAl?.data
                  ?.filter(e => {
                    const notAdded = !dataUser?.some(u => u?.receiveUserId === e?.id);
                    const matchesSearch = e?.fullName.toLowerCase().includes(searchVal.toLowerCase());
                    return notAdded && matchesSearch;
                  }).map(e => (
                    <div key={e.id} className="flex  mb-3 items-center justify-between">
                      <img
                        src={
                          e?.avatar
                            ? `http://37.27.29.18:8003/images/${e.avatar}`
                            : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
                        }
                        alt={e?.fullName || "User avatar"}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex items-center">
                        <h3>{e?.fullName.slice(0, 10)}{e?.fullName.length > 20 && "..."}</h3>
                        <input
                          onChange={() => setChatAdd(e?.id)}
                          type="checkbox"
                          className="w-4 h-4 ml-3 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-1"
                        />
                      </div>
                    </div>
                  ))}
              </DialogContent>
            </div>
            <DialogActions>
              <Button type='submit' onClick={() => { handleClose() }} autoFocus>
                chat
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </>

      {!hideSidebar && (
        <div className="hidden sm:flex flex-col xl:w-[300px] z-[300] sm:w-[510px] border-r border-gray-200 dark:border-gray-700 min-h-screen ">
          <span onClick={() => router.push("/")} className="xl:hidden ml-3 mt-3 cursor-pointer text-gray-600  dark:text-gray-300">
            <ArrowBackIcon />
          </span>
          <div className="px-4 xl:py-4 sm:py-0 flex-shrink-0">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{token?.name}</h3>
              <Button onClick={handleClickOpen} >
                <EditSquareIcon className="text-gray-600 dark:text-gray-300" />
              </Button>
            </div>
            <div className="w-full mt-4 py-2 px-3 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center gap-3">
              <Search className="text-gray-500 dark:text-gray-400" />
              <input
                onChange={(e) => setVal(e.target.value)}
                type="text"
                className="bg-transparent border-none outline-none w-full text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="Поиск"
              />
            </div>
          </div>

          <h4 className="px-4 mt-4 text-gray-700  dark:text-gray-300 font-medium">Сообщения</h4>
          <div className="flex-1 overflow-y-auto mt-2" style={{ scrollbarColor: "transparent transparent" }}>
            {dataUser.length > 0
              ? dataUser.filter(e => {
                if (!val) return true;
                const name = e.receiveUserId == token?.sid ? e.sendUserName : e.receiveUserName;
                return name.toLowerCase().includes(val.toLowerCase());
              }).map((e) => {
                const isActive = activeChatId === String(e.chatId);
                return (
                  <div
                    key={e.id}
                    onClick={() => router.push("/chats/" + e?.chatId)}
                    className={`flex px-4 py-3 items-center rounded gap-3 cursor-pointer transition-colors  hover:bg-gray-100 dark:hover:bg-gray-600
      ${isActive ? "bg-gray-200 dark:bg-gray-700" : ""}`}
                  >
                    <img
                      src={
                        (e.receiveUserId == token?.sid
                          ? e.sendUserImage
                          : e.receiveUserImage) ||
                        "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
                      }
                      alt={
                        (e.receiveUserId == token?.sid
                          ? e.sendUserName
                          : e.receiveUserName) || "User avatar"
                      }
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      onError={(ev) =>
                      (ev.target.src =
                        "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png")
                      }
                    />
                    <div className="min-w-0">
                      <h3 className="font-medium truncate">
                        {e.receiveUserId == token?.sid ? e.sendUserName : e.receiveUserName}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                        Последнее сообщение...
                      </p>
                    </div>
                  </div>
                );
              })
              : Array.from(new Array(5)).map((_, idx) => (
                <div key={idx} className="flex px-4 py-3 items-center rounded gap-3">
                  <Skeleton variant="circular" width={48} height={48} />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="60%" height={20} />
                    <Skeleton variant="text" width="80%" height={15} />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}


      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

export default Layout;
