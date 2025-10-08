"use client"
import { useState } from 'react'
import Link from 'next/link'
import { Menu, MenuItem, Tooltip, tooltipClasses } from '@mui/material'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import { useTranslation } from 'react-i18next'
import styled from '@emotion/styled'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'


import {
	add,
	compas,
	compasActive,
	homeIcon,
	homeIconActive,
	instagramMiniLogo,
	like,
	likeActive,
	message,
	messageActive,
	searchIcon,
	searchIconActive,
	setting,
	settings,
	threads,
	video,
	videoActive,
} from '@/assets/icon/layout/svg'

const LightTooltip = styled(({ className, ...props }) => (
	<Tooltip {...props} classes={{ popper: className }} />
))(() => ({
	[`& .${tooltipClasses.tooltip}`]: {
		backgroundColor: 'white',
		color: 'black',
		boxShadow: '0 0 5px 1px rgba(0,0,0, .0975)',
		fontSize: 11,
		'.MuiTooltip-arrow': {
			color: 'white',
		},
	},
}))

const MiniSideBar = ({ children }) => {
	const router = useRouter()
	const pathname = usePathname()
	// const [anchorEl, setAnchorEl] = (useState < null) | (HTMLElement > null)
	// const open = Boolean(anchorEl)
	const { t } = useTranslation()

	// const handleClick = event => setAnchorEl(event.currentTarget)
	// const handleClose = () => setAnchorEl(null)

	const renderIcon = (path, activeIcon, inactiveIcon) => {
		return pathname === path ? inactiveIcon : activeIcon
	}



	return (
		<div className='flex'>
			<section className='flex justify-center w-[50px] border-r-[2px] border-[#eee]  h-[100vh]'>
				<div className='sideBar h-full pb-[100px]'>
					<div className='m-auto flex justify-center pb-[10px] mt-[20px]'>
						{instagramMiniLogo}
					</div>
					<div className='flex flex-col justify-between h-full'>
						<div className='flex flex-col gap-[0.5rem] mt-4'>
							{/* Home Icon */}
							<LightTooltip title={t('layout.home')} placement='right' arrow>
								<Link href='/' passHref>
									<div className='flex  items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										{renderIcon('/', homeIconActive, homeIcon)}
									</div>
								</Link>
							</LightTooltip>

							{/* Search Icon */}
							<LightTooltip title={t('layout.search')} placement='right' arrow>
								<Link href='/search' passHref>
									<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										{renderIcon('/search', searchIconActive, searchIcon)}
									</div>
								</Link>
							</LightTooltip>

							{/* Explore Icon */}
							<LightTooltip title={t('layout.explore')} placement='right' arrow>
								<Link href='/explore' passHref>
									<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										{renderIcon('/explore', compasActive, compas)}
									</div>
								</Link>
							</LightTooltip>

							{/* Reels Icon */}
							<LightTooltip title={t('layout.reels')} placement='right' arrow>
								<Link href='/reels' passHref>
									<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										{renderIcon('/reels', videoActive, video)}
									</div>
								</Link>
							</LightTooltip>

							{/* Messages Icon */}
							<LightTooltip title={t('layout.message')} placement='right' arrow>
								<Link href='/chats' passHref>
									<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										{renderIcon('/chats', messageActive, message)}
									</div>
								</Link>
							</LightTooltip>

							{/* Notifications Icon */}
							<LightTooltip
								title={t('layout.notification')}
								placement='right'
								arrow
							>
								<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
									{renderIcon('/notification', likeActive, like)}
								</div>
							</LightTooltip>

							{/* Create Icon */}
							<LightTooltip title={t('layout.create')} placement='right' arrow>
								<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
									{add}
								</div>
							</LightTooltip>


							<LightTooltip title={t('layout.profile')} placement='right' arrow>
								<Link href='/profile' passHref>
									<div className='flex items-center super-svg gap-4 w-[90%] rounded-[8px] h-[52px] px-0 justify-center'>
										<Image
											className={`${router.pathname === '/profile'
												? 'border-[2px] border-[black] dark:border-[white] rounded-[50%]'
												: 'font-[400] rounded-[50%]'
												} text-[16px] block w-[30px] rounded-[50%] h-[25px]`}
											src={Profile}
											alt='Profile'
										/>
									</div>
								</Link>
							</LightTooltip>
						</div>
					</div>
				</div>
			</section>

			<div className='ml-[0px] w-full'>{children}</div>
		</div>
	)
}

export default MiniSideBar
