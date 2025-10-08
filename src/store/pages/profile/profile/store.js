
import axiosRequest from "@/lib/axiosRequest";

const { create } = require("zustand");


export const editProfile = create((set, get) => ({
  myData: {},

  getMyProfile: async () => {
    const { data } = await axiosRequest.get(`UserProfile/get-my-profile`)
    set({myData: data?.data})
  },

  putProfileImg: async (fd) => {
    await axiosRequest.put(`UserProfile/update-user-image-profile`, fd)
  },

}))






const useProfile = create((set, get) => ({
    myPost: [],
    following: [],
    followers: [],
    favoritePost:[],

    getFollowing: async (id) => {
        try {
            const { data } = await axiosRequest.get(`FollowingRelationShip/get-subscriptions?UserId=${id}`)
            set({ following: data?.data })

        } catch (error) {
            console.log(error);
        }
    },
    deleteFollowing: async (id) => {
        try {
            await axiosRequest.delete(`FollowingRelationShip/delete-following-relation-ship?followingUserId=`)
        } catch (error) {

        }
    },
    getMyPost: async () => {
        try {
            const { data } = await axiosRequest.get('Post/get-my-posts')
            set({ myPost: data })
            console.log(data);

        } catch (error) {
            console.log(error);

        }
    },
    getFollowing: async (id) => {
        try {
            const { data } = await axiosRequest.get(`FollowingRelationShip/get-subscriptions?UserId=${id}`)
            set({ following: data?.data || []})

        } catch (error) {
            console.log(error);
        }
    },
    getFollowers: async (id) => {
        try {
            const { data } = await axiosRequest.get(`FollowingRelationShip/get-subscribers?UserId=${id}`)
            set({ followers: data?.data ||[]})
        } catch (error) {
            console.log(error);
        }
    },
    getFavoritePost: async () => {
        try {
            const { data } = await axiosRequest.get(`UserProfile/get-post-favorites`)
             set({favoritePost:data?.data || []})
        } catch (error) {
            console.log(error);
        }
    }

}))

export default useProfile

