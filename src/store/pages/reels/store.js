import { data } from 'react-router-dom'

const { default: axiosRequest } = require('@/lib/axiosRequest')
const { create } = require('zustand')

const useRealsPage = create((set, get) => ({
	dataReals: [],
	dataComment: [],
	GetReals: async () => {
		try {
			const { data } = await axiosRequest.get('Post/get-reels')
			set({ dataReals: data?.data || [] })
		} catch (error) {
			console.error(error)
		}
	},
	ReelsPostLike: async id => {
		try {
			await axiosRequest.post(`Post/like-post?postId=${id}`)
			get()
		} catch (error) {
			console.log(error)
		}
	},
	Follow: async userId => {
		try {
			await axiosRequest.post(
				`FollowingRelationShip/add-following-relation-ship?followingUserId=${userId}`
			)
			get()
		} catch (error) {
			console.log(error)
		}
	},
	UnFollow: async userId => {
		try {
			await axiosRequest.delete(
				`FollowingRelationShip/delete-following-relation-ship?followingUserId=${userId}`
			)
			get()
		} catch (error) {
			console.log(error)
		}
	},
	GetComment: async () => {
		try {
			const { data } = await axiosRequest.get('Post/get-posts')
			set({ dataComment: data?.data || [] })
		} catch (error) {
			console.log(error)
		}
	},
	PostComment: async comment => {
		try {
			await axiosRequest.post(`Post/add-comment`, comment)
			get()
		} catch (error) {
			console.log(error)
		}
	},
}))

export default useRealsPage
