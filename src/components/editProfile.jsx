import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { editProfile } from '@/store/pages/profile/profile/store';
import { IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

export default function AnchorTemporaryDrawer({ state, setState, toggleDrawer }) {

  const { getMyProfile, myData, putProfileImg } = editProfile()
  React.useEffect(() => {
    getMyProfile()
  }, [])

  async function editImg(file) {
    const fd = new FormData()
    fd.append("imageFile", file)
    await putProfileImg(fd)
    getMyProfile()
  }

  const list = (anchor) => (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
      }}
      role="presentation"
    >
      {/* Header */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 2,
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Редактировать профиль
        </Typography>
        <IconButton
          onClick={toggleDrawer(anchor, false)}
          sx={{ color: 'text.primary' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ flexGrow: 1, p: 2 }}>
        <ListItem disablePadding sx={{ mb: 3 }}>
          <Box sx={{
            width: '100%',

            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: 1
          }} className="p-3" >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{
                position: 'relative',
                width: 60,
                height: 60,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid',
                borderColor: 'primary.main'
              }}>
                <img
                  src={`http://37.27.29.18:8003/images/${myData?.image}`}
                  alt="Profile"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'medium' }}>
                  {myData?.userName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ваш профиль
                </Typography>
              </Box>
            </Box>

            <label className="relative cursor-pointer">
              <Button
                startIcon={<CameraAltIcon />}
              >
                Новое фото
              </Button>
              <input
                type="file"
                accept="image/*"
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) editImg(file);
                }}
              />
            </label>
          </Box>
        </ListItem>


        <ListItem disablePadding>
          <Box sx={{
            width: '100%',
            p: 2,
            borderRadius: 2,

            border: '1px solid',
            borderColor: 'divider'
          }}>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Другие настройки профиля будут доступны здесь
            </Typography>
          </Box>
        </ListItem>
      </List>

      <Divider />

      {/* Footer */}
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={toggleDrawer(anchor, false)}
          sx={{ borderRadius: 2 }}
        >
          Закрыть
        </Button>
      </Box>
    </Box>
  );

  return (
    <div>
      {['right'].map((anchor) => (
        <React.Fragment key={anchor}>
          <button style={{ fontSize: '0px', width: "0px" }} onClick={toggleDrawer(anchor, true)}>
            {anchor}
          </button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            PaperProps={{
              sx: {
                width: { xs: '100%', sm: '400px' },
                maxWidth: '100%',
                height: '100%',
                borderTopLeftRadius: { xs: 0, sm: 12 },
                borderBottomLeftRadius: { xs: 0, sm: 12 }
              },
            }}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
