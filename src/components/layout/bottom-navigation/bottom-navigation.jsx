"use client"
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import {
  add,
  compas,
  compasActive,
  homeIcon,
  homeIconActive,
  message,
  messageActive,
  video,
  videoActive,
} from '@/assets/icon/layout/svg'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { useThemeMode } from '@/components/providers/theme-provider';
import ImageEditor from '@/components/imageEditor'
import { useState } from 'react'

export default function BottomNavigation({ children }) {
  const pathname = usePathname()
  let inChats = pathname.includes("/chats")
  // Define reusable classes
  const iconClass = "flex items-center gap-4 rounded-[8px] h-[52px] px-0 m-[0] justify-center"
  const profileClass = "w-[25px] h-[25px] rounded-[50%]"

  const { mode, toggleTheme } = useThemeMode();
  const icons = {
    '/': { active: homeIcon, inactive: homeIconActive },
    '/explore': { active: compas, inactive: compasActive },
    '/reels': { active: video, inactive: videoActive },
    '/chats': { active: message, inactive: messageActive },
    '/profile': { active: Profile, inactive: Profile },
  }



  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleOpenEditor = () => {
    setIsEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
  };
  return (
    <div>
      {children}
      {!inChats && <section className="fixed w-[100%] z-[10] bottom-0">
        <div className="flex gap-[0.5rem] mt-4 align-bottom bg-white dark:bg-black justify-evenly">
          {/* Home */}
          <Link className="block" href="/">
            <div className={iconClass}>
              {pathname === '/' ? icons['/'].active : icons['/'].inactive}
            </div>
          </Link>

          {/* Explore */}
          <Link href="/explore">
            <div className={iconClass}>
              {pathname === '/explore' ? icons['/explore'].active : icons['/explore'].inactive}
            </div>
          </Link>

          {/* Reels */}
          <Link href="/reels">
            <div className={iconClass}>
              {pathname === '/reels' ? icons['/reels'].active : icons['/reels'].inactive}
            </div>
          </Link>

          {/* Create Button */}
          <ImageEditor open={isEditorOpen} onClose={handleCloseEditor} />
          <div onClick={handleOpenEditor} className={iconClass}>
            {add}

          </div>

          {/* Chats */}
          <Link href="/chats">
            <div className={iconClass}>
              {pathname === '/chats' ? icons['/chats'].active : icons['/chats'].inactive}
            </div>
          </Link>

          {/* Profile */}
          <Link href="/profile">
            <div className={iconClass}>
              <Image
                className={`${pathname === '/profile' ? 'border-[2px] border-[solid] border-[black]' : ''} ${profileClass}`}
                src={Profile}
                alt="Profile"
              />
            </div>
          </Link>
        </div>
      </section>}
    </div>
  )
}
