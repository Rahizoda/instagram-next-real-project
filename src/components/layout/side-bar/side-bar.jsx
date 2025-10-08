"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg';
import { Menu, MenuItem } from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  homeIcon,
  homeIconActive,
  searchIcon,
  searchIconActive,
  compas,
  compasActive,
  video,
  videoActive,
  message,
  messageActive,
  like,
  likeActive,
  action,
  setting,
  savedIcon,
  problemIcon,
  threads,
} from '@/assets/icon/layout/svg';

import * as React from 'react';
import FlipToFrontOutlinedIcon from '@mui/icons-material/FlipToFrontOutlined';

import { styled } from '@mui/material/styles';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';

import Switch from '@mui/material/Switch';
import { useThemeMode } from '@/components/providers/theme-provider';

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import ImageEditor from '@/components/imageEditor';
import AnchorTemporaryDrawer from '@/components/editProfile';
import { jwtDecode } from 'jwt-decode';
import { editProfile } from '@/store/pages/profile/profile/store';

import Notification from '@/app/notification/page'


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '1px solid #000',
  boxShadow: 24,
  borderRadius: "20px",
  p: 2
};

const IOSSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#65C466',
        opacity: 1,
        border: 0,
        ...theme.applyStyles('dark', {
          backgroundColor: '#2ECA45',
        }),
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color: theme.palette.grey[100],
      ...theme.applyStyles('dark', {
        color: theme.palette.grey[600],
      }),
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: 0.7,
      ...theme.applyStyles('dark', {
        opacity: 0.3,
      }),
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: '#E9E9EA',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
    ...theme.applyStyles('dark', {
      backgroundColor: '#39393D',
    }),
  },
}));

const NavLink = ({ href, icon, activeIcon, label, isActive }) => (
  <Link legacyBehavior href={href}>
    <p className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-1 py-1 hover:bg-gray-100 text-black  dark:text-white    dark:hover:bg-gray-100 transition-colors duration-200 ${isActive(href)}`}>
      {isActive(href) ? activeIcon : icon}
      <p className="text-lg  dark:text-gray-100">{label}</p>
    </p>
  </Link>
);


import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

export default function SideBar({ children }) {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [open3, setOpen3] = useState(false);

  const { mode, toggleTheme } = useThemeMode();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState(null);
  const [isThemeChanging, setIsThemeChanging] = useState(false);
  const open = Boolean(anchorEl);
  const { t } = useTranslation();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const isActive = (path) => {
    const base = "block px-3 py-2 rounded-md transition-colors duration-200";
    const active =
      "font-bold text-black dark:text-white bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700";
    const inactive =
      "font-normal text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700";

    return pathname === path ? `${base} ${active}` : `${base} ${inactive}`;
  };

  const handleThemeToggle = () => {
    setIsThemeChanging(true);
    toggleTheme();

    setTimeout(() => {
      setIsThemeChanging(false);
    }, 300);
  };

  const handleOpenEditor = () => {
    setIsEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
  };

  const handleOpen3 = () => setOpen3(true);
  const handleClose3 = () => setOpen3(false);

  const [openn, setOpenn] = React.useState(false);
  const handleOpenn = () => setOpenn(true);
  const handleClosen = () => setOpenn(false);

  const [state, setState] = React.useState({ right: false });

  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) return;
    setState({ ...state, [anchor]: open });
  };



  const { getMyProfile, myData } = editProfile()
  useEffect(() => {
    getMyProfile()
  }, [])

  const router = useRouter()
  const [decodeToken, setDecodeToken] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/login")
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem("accessToken");
      if (token) {
        try {
          setDecodeToken(jwtDecode(token));
        } catch (err) {
          localStorage.removeItem("accessToken");
        }
      }
    }
  }, []);

  function logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem("accessToken"); // токенро тоза кун
    }
    router.push("/login");
  }

  return (
    <div className={`transition-opacity  duration-300 ${isThemeChanging ? 'opacity-70' : 'opacity-100'} `}>
      <Modal
        open={open3}
        onClose={handleClose3}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Отменить публикацию?
          </Typography>
          <hr className='  rounded-xl mt-4' />
          <Button
            onClick={() => { handleClose3(), handleCloseEditor() }}
            color="error" className='w-full block  ' >
            Удалить
          </Button>
          <hr className=' rounded-xl ' />
          <Button
            onClick={handleClose3}
            className='w-full block  '  >
            Отмена
          </Button>
        </Box>
      </Modal>

      {/* Image Editor Component */}
      <ImageEditor open={isEditorOpen} onClose={handleCloseEditor} />

      {/* Rest of your sidebar component */}
      <section className="w-[320px]  h-[100%] fixed border-r-2 border-gray-300 dark:border-gray-700  duration-300 ">
        <div className="sideBar h-full pb-[100px] ">
          <div className="m-auto ml-[20px] flex mt-[20px]">
            <span className="text-2xl font-[700] tracking-tight cursor-pointer instaTextLayout  ">
              Instagram
            </span>
          </div>
          <div className="flex flex-col justify-between h-full ">
            <div className="flex flex-col gap-2 mt-4  ">
              <NavLink href="/" icon={homeIcon} activeIcon={homeIconActive} label={t('layout.home')} isActive={isActive} />
              <NavLink href="/search" icon={searchIcon} activeIcon={searchIconActive} label={t('layout.search')} isActive={isActive} />
              <NavLink href="/explore" icon={compas} activeIcon={compasActive} label={t('layout.explore')} isActive={isActive} />
              <NavLink href="/reels" icon={video} activeIcon={videoActive} label={t('layout.reels')} isActive={isActive} />
              <NavLink href="/chats" icon={message} activeIcon={messageActive} label={t('layout.message')} isActive={isActive} />
               <Notification isMin={false} />

              <div
                onClick={handleOpenEditor}
                className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
                {action}
                <p className="text-lg  dark:text-gray-100">{t('layout.create')}</p>
              </div>

              <NavLink
                href="/profile"
                icon={
                  <img
                    className={`h-10 w-10
                        rounded-full object-center object-cover  ${pathname === '/profile'
                        ? `border-2 `
                        : ''
                      } `}
                    src={`http://37.27.29.18:8003/images/${myData.image}`}
                    alt="Profile"
                  />
                }
                label={t('layout.profile')}
                isActive={isActive}
                activeIcon={<img
                  className={`h-7 w-7 rounded-full object-center object-cover  ${pathname === '/profile'
                    ? `border-2 `
                    : ''
                    } `}
                  src={`http://37.27.29.18:8003/images/${myData.image}`}
                  alt="Profile"
                />}
              />
            </div>

            <div className="flex items-center  gap-4 w-[90%] m-auto rounded-md h-[52px] px-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              {threads}
              <p className="text-lg  dark:text-gray-100">{t('layout.threads')}</p>
            </div>

            <div className="flex  items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              <button onClick={handleClick} className="flex gap-5 items-center w-full">
                {setting}
                <p className="text-lg  dark:text-gray-100">{t('layout.more')}</p>
              </button>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                PaperProps={{
                  className: 'dark:bg-gray-900 dark:text-white',
                  style: {
                    color: 'var(--text-color)',
                  }
                }}
              >
                <MenuItem
                  sx={{ paddingY: "10px" }}
                  onClick={() => toggleDrawer('right', true)({ type: 'click' })}
                >
                  <p className='-mt-1' >
                    <ManageAccountsIcon />
                  </p>
                  <p className='text-[14px]   ' >
                    Редактировать Профиль
                  </p>
                </MenuItem>
                <MenuItem sx={{ paddingY: "10px" }}>
                  <FormGroup className='w-[240px]'>
                    <FormControlLabel
                      control={
                        <IOSSwitch
                          checked={mode === "dark"}
                          onChange={handleThemeToggle}
                          disabled={isThemeChanging}
                        />
                      }
                    />
                  </FormGroup>
                </MenuItem>
                <MenuItem sx={{ paddingY: "10px" }} onClick={handleOpenn} >
                  Выйти
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>
      </section>

      <AnchorTemporaryDrawer
        state={state}
        setState={setState}
        toggleDrawer={toggleDrawer}
      />


      <Modal
        open={openn}
        onClose={handleClosen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <Button
              onClick={() => {
                logout(), handleClosen()
              }}
              color="error" fullWidth > Выйти </Button>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <Button fullWidth onClick={handleClosen} > Отмена </Button>
          </Typography>
        </Box>
      </Modal>

      <div className="ml-[320px] transition-all duration-300">
        {children}
      </div>
    </div>
  );
}
