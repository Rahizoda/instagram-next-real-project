'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import useRealsPage from '@/store/pages/reels/store'
import { VolumeOff } from '@mui/icons-material'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import PauseIcon from '@mui/icons-material/Pause'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined'
import TurnedInNotOutlinedIcon from '@mui/icons-material/TurnedInNotOutlined'
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined'
import { Button, Modal } from 'antd'
import ShareModalReels from '@/components/pages/reels/ShareModalReels'

const Reels = () => {
	const { dataReals, GetReals, Follow, UnFollow, ReelsPostLike, PostComment } =
		useRealsPage()

	const videoRefs = useRef([])
	const [muted, setMuted] = useState(true)
	const [activeIndex, setActiveIndex] = useState(0)
	const [pausedIndices, setPausedIndices] = useState({})
	const [liked, setLiked] = useState({})
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [comment, setComment] = useState([])
	const [text, setText] = useState('')
	const [activePost, setActivePost] = useState(null)

	const [followingMap, setFollowingMap] = useState({})

	const handleFollowClick = id => {
		if (followingMap[id]) {
			UnFollow(id)
		} else {
			Follow(id)
		}
		setFollowingMap(prev => ({ ...prev, [id]: !prev[id] }))
	}

	useEffect(() => {
		GetReals()
	}, [])

	useEffect(() => {
		videoRefs.current.forEach((e, i) => {
			if (e) {
				if (i === activeIndex) {
					if (!pausedIndices[i]) e.play()
					e.muted = muted
				} else {
					e.pause()
					e.currentTime = 0
				}
			}
		})
	}, [activeIndex, muted, pausedIndices])

	const handleVideoClick = i => {
		setPausedIndices(prev => {
			const isPaused = prev[i] || false
			const video = videoRefs.current[i]
			if (video) {
				if (isPaused) video.play()
				else video.pause()
			}
			return { ...prev, [i]: !isPaused }
		})
	}

	const handleLike = i => {
		setLiked(prev => ({
			...prev,
			[i]: !prev[i],
		}))
	}

	const showModal = post => {
		setIsModalOpen(true)
		setComment(post.comments || [])
		setActivePost(post)
	}

	const handleClose = () => {
		setIsModalOpen(false)
		setText('')
		setActivePost(null)
	}

	const handleSend = async () => {
		if (!text.trim() || !activePost) return

		const obj = {
			postId: activePost.postId,
			comment: text,
		}

		try {
			await PostComment(obj)

			setComment(prev => [
				...prev,
				{
					userName: 'You',
					comment: text,
					dateCommented: new Date().toLocaleString(),
					userImage: null,
				},
			])

			setText('')
		} catch (err) {
			console.error('Ошибка при добавлении комментария', err)
		}
	}

	const handleEmojiClick = emojiData => {
		setText(prev => prev + emojiData.emoji)
	}
	const [isOpenShare, setIsOpenShare] = React.useState(false)
	return (
		<>
			{isOpenShare && <ShareModalReels onClose={() => setIsOpenShare(false)} />}
			<Swiper
				direction='vertical'
				style={{ height: '100vh' }}
				onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
			>
				{Array.isArray(dataReals) && dataReals.length > 0 ? (
					dataReals.map((e, i) => (
						<SwiperSlide key={e.postId}>
							<div
								style={{ position: 'relative' }}
								className='xl:w-[60%] h-full w-full xl:h-[95vh] mx-auto flex xl:mt-[15px] justify-center items-center'
							>
								<video
									ref={el => (videoRefs.current[i] = el)}
									src={`http://37.27.29.18:8003/images/${e.images}`}
									loop
									playsInline
									muted={muted}
									className='h-[100%] xl:w-[60%] w-full xl:rounded-2xl'
									style={{ objectFit: 'cover' }}
									onClick={() => handleVideoClick(i)}
								/>

								{pausedIndices[i] && (
									<div
										style={{
											position: 'absolute',
											top: '50%',
											left: '50%',
											transform: 'translate(-50%, -50%)',
											color: 'white',
											fontSize: '60px',
											pointerEvents: 'none',
										}}
									>
										<PauseIcon fontSize='inherit' />
									</div>
								)}

								<div className='flex items-center absolute xl:bottom-5 bottom-15 gap-[10px] left-0 xl:left-40'>
									<img
										src={`http://37.27.29.18:8003/images/${e.userImage}`}
										alt='Image User'
										className='w-[35px] h-[35px] rounded-full ml-3 inline-block object-cover'
									/>
									<h2 className='text-white'>{e.userName}</h2>

									<button
										onClick={() => handleFollowClick(e.userId)}
										className='ml-3 px-3 py-1 bg-none border-[2px] border-white rounded-[10px] text-white'
									>
										{followingMap[e.userId] ? 'Unfollow' : 'Follow'}
									</button>
								</div>

								<div className='flex flex-col gap-8 absolute xl:right-22 right-5 xl:bottom-10 bottom-17 xl:text-black text-white'>
									<button
										onClick={() => {
											handleLike(i)
											ReelsPostLike(e.postId)
										}}
									>
										{liked[i] ? (
											<FavoriteIcon style={{ color: 'red' }} />
										) : (
											<FavoriteBorderIcon />
										)}
									</button>

									<Button
										style={{ backgroundColor: 'transparent' }}
										type='primary'
										onClick={() => showModal(e)}
									>
										<ChatBubbleOutlineOutlinedIcon className='xl:text-black text-white' />
									</Button>

									<button onClick={() => setIsOpenShare(true)}>
										<SendOutlinedIcon />
									</button>
									<button>
										<TurnedInNotOutlinedIcon />
									</button>
									<button>
										<MoreHorizOutlinedIcon />
									</button>
								</div>
							</div>
						</SwiperSlide>
					))
				) : (
					<div className='text-white text-center mt-20'>Загрузка...</div>
				)}

				<button
					onClick={() => setMuted(prev => !prev)}
					className='absolute xl:top-10 xl:right-105 top-5 right-5 bg-black p-3 rounded-full text-white hover:bg-black  transition z-50'
				>
					{muted ? <VolumeOff /> : <VolumeUpIcon />}
				</button>
			</Swiper>

			<Modal
				open={isModalOpen}
				onCancel={handleClose}
				footer={null}
				closable
				width={400}
				bodyStyle={{
					backgroundColor: '#fff',
					borderRadius: '15px',
					color: '#000',
					padding: '16px',
				}}
			>
				<h2 className='font-bold text-lg mb-4'>Comments</h2>
				<div className='max-h-[400px] overflow-y-auto custom-scrollbar'>
					{comment.map((c, index) => (
						<div
							key={index}
							className='flex items-center justify-between py-3 border-b border-gray-200'
						>
							<div className='flex items-center space-x-3'>
								<img
									src={
										c.userImage
											? `http://37.27.29.18:8003/images/${c.userImage}`
											: 'https://www.pngkit.com/png/detail/281-2812821_user-account-management-logo-user-icon-png.png'
									}
									alt={c.userName}
									className='w-10 h-10 rounded-full object-cover'
								/>
								<div>
									<p className='text-sm font-medium'>{c.userName}</p>
									<p className='text-sm'>{c.comment}</p>
								</div>
							</div>
							<button className='text-gray-400 hover:text-red-500'>
								<FavoriteBorderIcon />
							</button>
						</div>
					))}
				</div>

				<div className='mt-4'>
					<div className='flex items-center gap-2'>
						<input
							type='text'
							value={text}
							onChange={e => setText(e.target.value)}
							placeholder='Add a comment...'
							className='flex-1 border border-gray-300 px-3 py-2 rounded-md focus:outline-none'
						/>

						<button
							onClick={handleSend}
							className='bg-blue-500 text-white px-4 py-2 rounded-md'
						>
							Send
						</button>
					</div>
				</div>
			</Modal>
		</>
	)
}

export default Reels
