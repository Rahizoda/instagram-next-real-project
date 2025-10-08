'use client'

import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import { useSubscribers } from '@/store/pages/notification/store'
import Link from 'next/link'
import { Avatar } from '@mui/material'

const SimpleNotificationsDrawer = ({ open, onClose }) => {
	const { data, loading, error, getSubscribers, followToUser } = useSubscribers()
	const [isMounted, setIsMounted] = useState(open)
	const [isVisible, setIsVisible] = useState(open)

	useEffect(() => {
		if (open) {
			setIsMounted(true)
			setTimeout(() => setIsVisible(true), 20)
			getSubscribers()
		} else {
			setIsVisible(false)
			const timeout = setTimeout(() => setIsMounted(false), 300)
			return () => clearTimeout(timeout)
		}
	}, [open, getSubscribers])


	console.log("Data log", data);
	
	if (!isMounted) return null

	return typeof window !== 'undefined'
		? ReactDOM.createPortal(
				<div
					className={`fixed top-0 left-0 sm:left-[350px]  w-full sm:w-[400px] bg-white dark:bg-[#121212] border-r border-gray-200 dark:border-gray-800 z-[9999] flex flex-col transition-transform duration-300 ${
						isVisible ? 'translate-x-0' : '-translate-x-full'
					}`}
				>
					<div className='flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800'>
						<h2 className='text-lg font-semibold text-gray-900 dark:text-gray-100'>
							Уведомления
						</h2>
						<button
							className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
							onClick={onClose}
						>
							✕
						</button>
					</div>

					<div className='flex-1 overflow-y-auto p-4'>
						{loading && (
							<div className='flex justify-center mt-8'>
								<div className='w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin' />
							</div>
						)}

						{error && <p className='text-red-500 text-center mt-4'>{error}</p>}

						{!loading && !error && data.length > 0 && (
							<div className='space-y-4'>
								<h3 className='text-sm font-semibold text-gray-800 dark:text-gray-200'>
									На этой неделе
								</h3>

								{data.map((e) => (
									<div
										key={e.userShortInfo.userId}
										className='flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1f1f1f]'
									>
										<Link
											href={`/profile/${e.userShortInfo.userId}`}
											className='flex items-center gap-3'
											onClick={onClose}
										>
											<Avatar
												src={
													e.userShortInfo.userPhoto
														? `http://37.27.29.18:8003/images/${e.userShortInfo.userPhoto}`
														: '/default-avatar.png'
												}
												alt={e.userShortInfo.userName}
												width={44}
												height={44}
												className='rounded-full object-cover'
											/>
											<div>
												<p className='text-sm font-medium text-gray-900 dark:text-white'>
													{e.userShortInfo.userName}
												</p>
												<p className='text-xs text-gray-500 dark:text-gray-400'>
													подписался(-ась) на вас
												</p>
											</div>
										</Link>

										<button
											onClick={() =>
												followToUser(
													e.userShortInfo.userId,
													e.userShortInfo.isSubscriber
												)
											}
											className={`px-3 py-1 text-sm rounded-md font-medium active:scale-95 transition ${
												e.userShortInfo.isSubscriber
													? 'bg-white dark:bg-[#2a2a2a] text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-[#333]'
													: 'bg-blue-500 text-white hover:bg-blue-600'
											}`}
										>
											{e.userShortInfo.isSubscriber ? 'Followed' : 'Follow'}
										</button>
									</div>
								))}
							</div>
						)}

						{!loading && !error && data.length === 0 && (
							<p className='text-center text-gray-500 dark:text-gray-400 mt-6'>
								Пока уведомлений нет
							</p>
						)}
					</div>
				</div>,
				document.body
		  )
		: null
}

export default SimpleNotificationsDrawer
