import axiosRequest from "@/lib/axiosRequest";
const { create } = require("zustand");


export const IntersNoe = create((set, get) => ({
  dataPost: [],
  dataReels: [],
  dataById: [],

  getPost: async () => {
    const { data } = await axiosRequest(`Post/get-posts?PageSize=1000`)
    set({ dataPost: data?.data })
  },

  getReels: async () => {
    const { data } = await axiosRequest(`Post/get-reels`)
    set({ dataReels: data?.data })
  },

  getreelsId: async (id) => {
    try {
      const { data } = await axiosRequest.get(`Post/get-post-by-id?id=${id}`)
      set({ dataById: data?.data })
    } catch (error) { console.error(error) }
  },

  folowUser: async (id) => {
    try {
      await axiosRequest.post(`FollowingRelationShip/add-following-relation-ship?followingUserId=${id}`)
    } catch (error) { console.error(error) }
  },
  ComitUser: async (obj) => {
    try {
      await axiosRequest.post(`Post/add-comment`, obj)
    } catch (error) { console.error(error) }
  },
  isFolowUser: async (id) => {
    try {
      await axiosRequest.delete(`FollowingRelationShip/delete-following-relation-ship?followingUserId=${id}`)
    } catch (error) {

    }
  }
}))
