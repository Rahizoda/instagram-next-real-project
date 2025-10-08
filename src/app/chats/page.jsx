
"use client"
import Image from "next/image";
import { useState } from 'react';
import { Button } from "@mui/material";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import useUserChatStore from "@/store/pages/chat/store";


export default function DefaultChat() {

	const { getUs, dataUser, getAlUs, dataAl, postUserChat } = useUserChatStore();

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


	return <>
		<div className="flex min-h-screen items-center justify-center text-center">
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
									<div className='max-h-[400px] w-[300px] overflow-y-auto' style={{ scrollbarColor: "transparent transparent " }}>
										<DialogContent>
											{dataAl?.data
												?.filter(e => !dataUser?.some(u => u?.receiveUserId === e?.id))
												.map(e => (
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

			<div>
				<img
					src={"/locales/freeIcon.png/"}
					alt="Frame"
					className="w-[100px] m-auto"
				/>
				<p className="mt-4 mb-2">Your messages</p>
				<h6 className="">
					Send private photos and messages to a friend or group</h6>
				<Button
					onClick={handleClickOpen}
					sx={{
						bgcolor: "bg-blue-500", padding: "10px 25px  10px 25px"
						, marginTop: "20px"

					}} > Send message </Button>
			</div>
		</div>
	</>
}
