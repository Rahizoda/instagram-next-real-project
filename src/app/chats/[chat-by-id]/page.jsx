"use client";

import * as React from 'react';
import { useState, useRef, useEffect, use } from "react";
import { ReactMic } from "react-mic";
import useUserChatStore from "@/store/pages/chat/store";
import EmojiPicker from "emoji-picker-react";
import { Button, IconButton, Popover } from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import PermMediaOutlinedIcon from "@mui/icons-material/PermMediaOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import Skeleton from "@mui/material/Skeleton";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import CallIcon from "@mui/icons-material/Call";
import InfoIcon from "@mui/icons-material/Info";
import VideocamIcon from "@mui/icons-material/Videocam";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { EmojiEmotions, Delete } from "@mui/icons-material";
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import CircularProgress from '@mui/material/CircularProgress';

export default function ChatById({ params }) {
	const { getUsById, dataUserById, dataUser, sendMassage, delMasage, delChat } = useUserChatStore();
	const [token, setToken] = useState(null);
	const [message, setMessage] = useState("");
	const [showEmojiPicker, setShowEmojiPicker] = useState(false);
	const [showScrollBtn, setShowScrollBtn] = useState(false);
	const [file, setFile] = useState(null);
	const [filePreview, setFilePreview] = useState(null);
	const [isRecording, setIsRecording] = useState(false);
	const [recordingLevel, setRecordingLevel] = useState(0);
	const [isLoading, setIsLoading] = useState(true);
	const [isSending, setIsSending] = useState(false);
	const [deleteAnchorEl, setDeleteAnchorEl] = useState(null);
	const [messageToDelete, setMessageToDelete] = useState(null);
	const [isDeleting, setIsDeleting] = useState(false);

	// Массив для синхронных сообщений
	const [dataSync, setDataSync] = useState([]);

	const emojiPickerRef = useRef(null);
	const messagesEndRef = useRef(null);
	const scrollContainerRef = useRef(null);
	const recordingIntervalRef = useRef(null);
	const router = useRouter();

	const [state, setState] = React.useState({
		top: false,
		left: false,
		bottom: false,
		right: false,
	});

	const toggleDrawer = (anchor, open) => (event) => {
		if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
			return;
		}
		setState({ ...state, [anchor]: open });
	};

	const resolvedParams = use(params);
	const chatId = resolvedParams["chat-by-id"];

	const list = (anchor) => (
		<Box
			sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
			className='dark:bg-black min-h-screen'
			role="presentation"
			onKeyDown={toggleDrawer(anchor, false)}
		>
			<List>
				<ListItem disablePadding>
					<ListItemButton>
						<ListItemIcon>
							Информация
						</ListItemIcon>
					</ListItemButton>
				</ListItem>
				<ListItem disablePadding>
					<ListItemButton>
						<ListItemIcon
							onClick={async () => {
								toggleDrawer(anchor, false);
								setIsLoading(true);
								await delChat(chatId);
								router.push("/chats/");
							}}
							sx={{ color: "red" }} >
							Удалить Чат
						</ListItemIcon>
					</ListItemButton>
				</ListItem>
				<Divider />
			</List>
		</Box>
	);

	useEffect(() => {
		const accessToken = localStorage.getItem("accessToken");
		try {
			const decodedToken = jwtDecode(accessToken);
			if (accessToken) setToken(decodedToken);
		} catch (err) {
			console.error("Token decoding error:", err);
		}
	}, []);

	useEffect(() => {
		const loadChatData = async () => {
			setIsLoading(true);
			try {
				await getUsById(chatId);
			} catch (error) {
				console.error("Error loading chat data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		if (chatId) {
			loadChatData();
		}
	}, [chatId]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
				setShowEmojiPicker(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

	useEffect(() => {
		if (!isLoading) {
			scrollToBottom();
		}
	}, [dataUserById?.data, dataSync, isLoading]);

	const handleScroll = () => {
		const container = scrollContainerRef.current;
		if (!container) return;
		const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
		setShowScrollBtn(!isNearBottom);
	};

	useEffect(() => {
		const container = scrollContainerRef.current;
		if (container) container.addEventListener("scroll", handleScroll);
		return () => container?.removeEventListener("scroll", handleScroll);
	}, []);

	const onEmojiClick = (emojiData) => {
		setMessage((prev) => prev + emojiData.emoji);
		setShowEmojiPicker(false);
		if (navigator.vibrate) navigator.vibrate(50);
	};

	const onFileChange = (e) => {
		const selectedFile = e.target.files[0];
		if (!selectedFile) return;

		setFile(selectedFile);
		const reader = new FileReader();
		reader.onloadend = () => setFilePreview(reader.result);
		reader.readAsDataURL(selectedFile);

		if (navigator.vibrate) navigator.vibrate(50);
	};

	const removeFile = () => {
		setFile(null);
		setFilePreview(null);
	};

	const startRecording = () => {
		setIsRecording(true);
		recordingIntervalRef.current = setInterval(() => {
			setRecordingLevel(Math.floor(Math.random() * 100));
		}, 100);
	};

	const stopRecording = () => {
		setIsRecording(false);
		if (recordingIntervalRef.current) {
			clearInterval(recordingIntervalRef.current);
			setRecordingLevel(0);
		}
	};

	const onStopRecording = (recordedBlob) => {
		const audioFile = new File([recordedBlob.blob], "voice_message.mp3", { type: "audio/mp3" });
		setFile(audioFile);
		const url = URL.createObjectURL(audioFile);
		setFilePreview(url);
		stopRecording();
	};

	const onsubmitMass = async (e) => {
		e.preventDefault();
		if (!message && !file) return;

		// Создаем синхронное сообщение и добавляем в dataSync
		const syncMessage = {
			id: `sync-${Date.now()}`,
			messageId: `sync-${Date.now()}`,
			messageText: message,
			file: file ? URL.createObjectURL(file) : null,
			userId: token?.sid,
			createdAt: new Date().toISOString(),
			isSync: true, // Флаг что это синхронное сообщение
			tempId: `sync-${Date.now()}`
		};

		// Синхронно добавляем в dataSync
		setDataSync(prev => [...prev, syncMessage]);

		setIsSending(true);
		const formData = new FormData();
		formData.append("ChatId", chatId);
		formData.append("MessageText", message);
		if (file) formData.append("File", file, file.name);

		try {
			await sendMassage(formData);
			setMessage("");
			removeFile();

			// После успешной отправки загружаем актуальные данные
			await getUsById(chatId);

			// Очищаем dataSync после успешного ответа 200
			setDataSync([]);

		} catch (error) {
			console.error("Error sending message:", error);
			// В случае ошибки оставляем сообщение в dataSync
			setDataSync(prev =>
				prev.map(msg =>
					msg.tempId === syncMessage.tempId
						? { ...msg, isError: true }
						: msg
				)
			);
		} finally {
			setIsSending(false);
		}
	};

	// Delete message with popover confirmation
	const handleDeleteClick = (event, message) => {
		setDeleteAnchorEl(event.currentTarget);
		setMessageToDelete(message);
	};

	const handleDeleteConfirm = async () => {
		if (!messageToDelete) return;

		setIsDeleting(true);
		try {
			await delMasage(messageToDelete?.messageId, chatId);
			await getUsById(chatId);
		} catch (error) {
			console.error("Error deleting message:", error);
		} finally {
			setIsDeleting(false);
			setDeleteAnchorEl(null);
			setMessageToDelete(null);
		}
	};

	const handleDeleteCancel = () => {
		setDeleteAnchorEl(null);
		setMessageToDelete(null);
	};

	const firstRenderTime = useRef(new Date());
	const formatMessageTime = (timestamp) => {
		if (!timestamp) return "";
		const date = new Date(timestamp);
		const diffInHours = (firstRenderTime.current - date) / (1000 * 60 * 60);
		if (diffInHours < 24)
			return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
		return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
	};

	return (
		<div className="relative h-screen flex flex-col">
			{/* Header */}
			<div className="sticky top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-900 px-4 py-3 w-full ml-auto">
				<div className="flex items-center justify-between w-[97%] mx-auto">
					<div className="flex items-center gap-4 flex-1">
						<span onClick={() => router.push("/chats")} className="xl:hidden cursor-pointer text-gray-600 dark:text-gray-300">
							<ArrowBackIcon />
						</span>
						{Array.isArray(dataUser) && dataUser.length > 0 ? (
							dataUser.slice().reverse().map((e, index) => {
								if (e.chatId == params["chat-by-id"]) {
									return (
										<div key={index} onClick={() => router.push(`/infouserbyid/${params["chat-by-id"]}`)} className="flex items-center gap-3 cursor-pointer ">
											<img src={(e.receiveUserId == token?.sid ? e.sendUserImage : e.receiveUserImage)?.length > 0 ? `http://37.27.29.18:8003/images/${e.receiveUserId == token?.sid ? e.sendUserImage : e.receiveUserImage}` : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt="User avatar" className="w-8 h-8 rounded-full object-cover" />
											<span className="text-gray-800 dark:text-gray-200 font-semibold text-sm">
												{e.receiveUserId == token?.sid ? e.sendUserName : e.receiveUserName}
											</span>
										</div>
									);
								}
							})
						) : (
							<div className="flex items-center gap-3">
								<div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
								<div className="h-4 w-24 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
							</div>
						)}
					</div>
					<div className="flex items-center xl:gap-4 sm:gap-2">
						<button className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
							<CallIcon />
						</button>
						<button className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
							<VideocamIcon />
						</button>

						{['right'].map((anchor) => (
							<React.Fragment key={anchor}>
								<button
									onClick={toggleDrawer(anchor, true)}
									className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
									<InfoIcon />
								</button>
								<Drawer
									anchor={anchor}
									open={state[anchor]}
									onClose={toggleDrawer(anchor, false)}
								>
									{list(anchor)}
								</Drawer>
							</React.Fragment>
						))}
					</div>
				</div>
			</div>

			{/* Messages Area */}
			<div ref={scrollContainerRef} className="flex-1 pt-4 pb-24 overflow-y-auto" style={{ scrollbarColor: "transparent transparent" }} >
				<div className="w-full mx-auto px-4 py-2">
					{isLoading ? (
						// Loading Skeleton
						Array.from({ length: 6 }).map((_, index) => (
							<div
								key={index}
								className={`flex mb-3 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
							>
								<Skeleton
									variant="rounded"
									width={index % 2 === 0 ? 200 : 250}
									height={50}
									className="rounded-2xl opacity-60"
								/>
							</div>
						))
					) : dataUserById?.data?.length > 0 ? (
						// Основные сообщения из dataUserById
						<>
							{dataUserById.data.slice().reverse().map((e) => {
								const isMyMessage = e?.userId === token?.sid;
								return (
									<div
										key={e.id}
										className={`flex items-center mb-3 group ${isMyMessage ? "justify-end" : "justify-start"}`}
									>
										{isMyMessage &&
											<IconButton
												onClick={(event) => handleDeleteClick(event, e)}
												className='xl:opacity-0 xl:group-hover:opacity-100 mr-2 transition-opacity duration-200'
												size="small"
												disabled={isDeleting}
											>
												{isDeleting && messageToDelete?.messageId === e.messageId ? (
													<CircularProgress size={20} />
												) : (
													<Delete fontSize="small" />
												)}
											</IconButton>
										}
										<div
											className={`max-w-xs lg:max-w-md px-3 py-2 rounded-2xl shadow-sm break-words transition-all duration-200 ease-in-out
            ${isMyMessage
													? "bg-gradient-to-r from-blue-200/80 to-blue-300/80 text-white rounded-br-lg"
													: "bg-gray-100/70 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 rounded-bl-lg"
												} hover:shadow-md`}
										>
											<p className="text-sm leading-relaxed">{e.messageText}</p>
											{e.file && e.file.endsWith(".mp4") && (
												<video
													controls
													src={`http://37.27.29.18:8003/images/${e.file}`}
													className="mt-2 xl:max-h-30 sm:max-w-30 rounded-xl shadow-sm"
												/>
											)}
											{e.file && e.file.endsWith(".mp3") && (
												<audio
													controls
													src={`http://37.27.29.18:8003/images/${e.file}`}
													className="xl:max-w-[300px] sm:max-w-[180px] mt-2"
												/>
											)}


											{e.file && !e.file.endsWith(".mp4") && !e.file.endsWith(".mp3") && (
												<img
													src={`http://37.27.29.18:8003/images/${e.file}`}
													alt="attachment"
													className="mt-2 max-h-48 rounded-xl object-cover shadow-sm"
												/>
											)}


											<div
												className={`text-[11px] mt-1 opacity-70
              ${isMyMessage
														? "text-blue-100"
														: "text-gray-500 dark:text-gray-400"
													}`}
											>
												{formatMessageTime(
													e?.createdAt || e?.timestamp || new Date().toISOString()
												)}
											</div>
										</div>
									</div>
								);
							})}

							{/* Синхронные сообщения из dataSync (показываются под основными) */}
							{dataSync.map((e) => {
								const isMyMessage = e?.userId === token?.sid;
								const isSyncMessage = e.isSync;

								return (
									<div
										key={e.id}
										className={`flex items-center mb-3 group ${isMyMessage ? "justify-end" : "justify-start"}`}
									>
										{isMyMessage && isSyncMessage && (
											<div className='mr-2'>
												<CircularProgress size={16} />
											</div>
										)}
										<div
											className={`max-w-xs lg:max-w-md px-3 py-2 rounded-2xl shadow-sm break-words transition-all duration-200 ease-in-out
            ${isMyMessage
													? "bg-gradient-to-r from-blue-200/80 to-blue-300/80 text-white rounded-br-lg opacity-80"
													: "bg-gray-100/70 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 rounded-bl-lg opacity-80"
												}
												${e.isError ? 'bg-red-200/80 dark:bg-red-800/80' : ''}
												hover:shadow-md`}
										>
											<p className="text-sm leading-relaxed">{e.messageText}</p>
											{e.file && e.file.endsWith(".mp4") && (
												<video
													controls
													src={e.file}
													className="mt-2 xl:max-h-30 sm:max-w-30 rounded-xl shadow-sm"
												/>
											)}
											{e.file && e.file.endsWith(".mp3") && (
												<audio
													controls
													src={e.file}
													className="xl:max-w-[300px] sm:max-w-[180px] mt-2"
												/>
											)}


											{e.file && !e.file.endsWith(".mp4") && !e.file.endsWith(".mp3") && (
												<img
													src={e.file}
													alt="attachment"
													className="mt-2 max-h-48 rounded-xl object-cover shadow-sm"
												/>
											)}


											<div
												className={`text-[11px] mt-1 opacity-70 flex items-center gap-1
              ${isMyMessage
														? "text-blue-100"
														: "text-gray-500 dark:text-gray-400"
													}`}
											>
												{isSyncMessage && !e.isError && (
													<>
														<CircularProgress size={8} />
														<span>Отправка...</span>
													</>
												)}
												{e.isError && (
													<span className="text-red-500">Ошибка отправки</span>
												)}
											</div>
										</div>
									</div>
								);
							})}
						</>
					) : (
						// No messages state
						<>
							{Array.from({ length: 6 }).map((_, index) => (
								<div
									key={index}
									className={`flex mb-3 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
								>
									<Skeleton
										variant="rounded"
										width={index % 2 === 0 ? 200 : 250}
										height={50}
										className="rounded-2xl opacity-60"
									/>
								</div>
							))}

							{/* Синхронные сообщения даже когда нет основных */}
							{dataSync.map((e) => {
								const isMyMessage = e?.userId === token?.sid;
								const isSyncMessage = e.isSync;

								return (
									<div
										key={e.id}
										className={`flex items-center mb-3 group ${isMyMessage ? "justify-end" : "justify-start"}`}
									>
										{isMyMessage && isSyncMessage && (
											<div className='mr-2'>
												<CircularProgress size={16} />
											</div>
										)}
										<div
											className={`max-w-xs lg:max-w-md px-3 py-2 rounded-2xl shadow-sm break-words transition-all duration-200 ease-in-out
            ${isMyMessage
													? "bg-gradient-to-r from-blue-200/80 to-blue-300/80 text-white rounded-br-lg opacity-80"
													: "bg-gray-100/70 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 rounded-bl-lg opacity-80"
												}
												${e.isError ? 'bg-red-200/80 dark:bg-red-800/80' : ''}
												hover:shadow-md`}
										>
											<p className="text-sm leading-relaxed">{e.messageText}</p>
											{e.file && (
												<img
													src={e.file}
													alt="attachment"
													className="mt-2 max-h-48 rounded-xl object-cover shadow-sm"
												/>
											)}
											<div
												className={`text-[11px] mt-1 opacity-70 flex items-center gap-1
              ${isMyMessage
														? "text-blue-100"
														: "text-gray-500 dark:text-gray-400"
													}`}
											>
												{isSyncMessage && !e.isError && (
													<>
														<CircularProgress size={8} />
														<span>Отправка...</span>
													</>
												)}
												{e.isError && (
													<span className="text-red-500">Ошибка отправки</span>
												)}
											</div>
										</div>
									</div>
								);
							})}
						</>
					)}

					<div ref={messagesEndRef} />
				</div>
			</div>

			{/* Delete Confirmation Popover */}
			<Popover
				open={Boolean(deleteAnchorEl)}
				anchorEl={deleteAnchorEl}
				onClose={handleDeleteCancel}
				anchorOrigin={{
					vertical: 'center',
					horizontal: 'left',
				}}
				transformOrigin={{
					vertical: 'center',
					horizontal: 'right',
				}}
			>
				<div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
					<p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Удалить сообщение?</p>
					<div className="flex gap-2">
						<Button
							variant="outlined"
							size="small"
							onClick={handleDeleteCancel}
							disabled={isDeleting}
						>
							Отмена
						</Button>
						<Button
							variant="contained"
							color="error"
							size="small"
							onClick={handleDeleteConfirm}
							disabled={isDeleting}
							startIcon={isDeleting ? <CircularProgress size={16} /> : null}
						>
							{isDeleting ? 'Удаление...' : 'Удалить'}
						</Button>
					</div>
				</div>
			</Popover>

			{/* Scroll to Bottom Button */}
			{showScrollBtn && (
				<button onClick={scrollToBottom} className="absolute bottom-28 right-6 py-2 px-[9px] text-black rounded-full shadow-md bg-blue-100 transition-colors">
					<ArrowDownwardIcon />
				</button>
			)}

			{/* Message Input */}
			<div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-black xl:w-[77.1%] sm:w-full ml-auto border-t border-gray-200 dark:border-gray-800">
				<div className="xl:w-[97%] sm:w-full mx-auto xl:px-4 sm:px-2 py-3">
					{isRecording && (
						<div className="absolute bottom-full mb-2 left-4 right-4 bg-red-100 dark:bg-red-900/30 rounded-lg p-3 border border-red-200 dark:border-red-700">
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<div className="w-4 h-4 bg-red-500 rounded-full animate-pulse mr-2"></div>
									<span className="text-red-600 dark:text-red-400 text-sm font-medium">Запись...</span>
								</div>
								<div className="flex items-center space-x-1">
									{[20, 40, 60, 40, 20].map((height, index) => (
										<div
											key={index}
											className="w-1 bg-red-400 rounded-full transition-all duration-300"
											style={{
												height: `${(recordingLevel / 100) * height}px`,
												minHeight: '2px'
											}}
										></div>
									))}
								</div>
								<span className="text-red-500 text-xs">{recordingLevel}%</span>
							</div>
						</div>
					)}

					<div className="bg-gray-100 dark:bg-gray-900 rounded-full px-4 py-2 flex flex-col gap-1">
						{filePreview && (
							<div className="absolute xl:-mt-[120px] sm:-mt-[90px] ">
								{file?.type.startsWith("image") && <img src={filePreview} alt="preview" className="xl:max-h-16 sm:max-h-12 rounded-lg" />}
								{file?.type.startsWith("audio") && <audio controls src={filePreview} className="xl:max-w-full sm:max-w-[90%] mt-1" />}
								<IconButton size="small" onClick={removeFile} className="absolute top-1 right-1 bg-white dark:bg-gray-700 p-0.5">
									<CloseIcon fontSize="small" />
								</IconButton>
							</div>
						)}

						<form onSubmit={onsubmitMass} className="flex items-center gap-2">
							<div className="relative">
								<Button type="button" onClick={() => setShowEmojiPicker(!showEmojiPicker)} className="text-gray-500 dark:text-gray-400 !min-w-0 xl:!p-2 sm:p-0">
									<EmojiEmotions />
								</Button>
								{showEmojiPicker && (
									<div ref={emojiPickerRef} className="absolute bottom-full mb-2 left-0 z-50">
										<EmojiPicker onEmojiClick={onEmojiClick} width={300} height={400} skinTonesDisabled searchDisabled={false} previewConfig={{ showPreview: false }} theme={document.documentElement.classList.contains("dark") ? "dark" : "light"} />
									</div>
								)}
							</div>

							<input
								type="text"
								placeholder="Message..."
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								className="flex-1 bg-transparent border-none outline-none py-2 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
								disabled={isSending}
							/>

							<div className="flex items-center gap-1">
								<Button
									type="button"
									onMouseDown={startRecording}
									onMouseUp={stopRecording}
									className={`text-gray-500 dark:text-gray-400 !min-w-0 xl:!p-2 sm:p-0 ${isRecording ? "text-red-500 animate-bounce" : "text-gray-500 dark:text-gray-400"}`}
									disabled={isSending}
								>
									<MicIcon fontSize="small" />
								</Button>

								<label className="relative cursor-pointer text-blue-700 dark:text-gray-400 !min-w-0 xl:!p-2 sm:p-0 -mt-0.5 ">
									<input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={onFileChange} disabled={isSending} />
									<PermMediaOutlinedIcon className="text-blue-500 dark:text-blue-300 !min-w-10" sx={{ fontSize: 20 }} />
								</label>

								<Button
									type="submit"
									className="text-blue-500 dark:text-blue-400 !min-w-0 xl:!p-2 sm:p-0"
									disabled={isSending || (!message && !file)}
								>
									{isSending ? <CircularProgress size={20} /> : <SendOutlinedIcon sx={{ fontSize: 20 }} />}
								</Button>
							</div>

							<ReactMic record={isRecording} className="hidden" onStop={onStopRecording} mimeType="audio/mp3" />
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
