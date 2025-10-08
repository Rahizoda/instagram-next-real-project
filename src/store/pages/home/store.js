import axiosRequest from "@/lib/axiosRequest";
const { create } = require("zustand");

const useHome = create((set, get) => ({
    dataStories: [],
    users: [],
    posts: [],
    mypost:[],
    profile: [],
    loading: false,
    error: null,
    getStories: async () => {
        try {
            const { data } = await axiosRequest.get("Story/get-stories")
            set({ dataStories: data || [] , loading: false  })
        } catch (error) {
           set({ error: err.message, loading: false });
        }
    },
    addStories: async (strories) => {
        try {
           await axiosRequest.post('Story/AddStories' ,strories )
           get().getStories()
        } catch (error) {
            console.log(error);
        }
    },
    getUsers: async () => {
        try {
            const { data } = await axiosRequest.get('User/get-users?pageNumber=1&pageSize=150')
            set({ users: data?.data || [] , loading:true})
            set({loading:false})
        } catch (error) {
            console.log(error);
        }
    },
    userFollow: async (userId) => {
        try {
            await axiosRequest.post(`FollowingRelationShip/add-following-relation-ship?followingUserId=${userId}`)
            get().getUsers()
        } catch (error) {
           console.log(error);
        }
    },
    unuserFollow: async (userId) => {
        try {
            await axiosRequest.delete(`/FollowingRelationShip/delete-following-relation-ship?followingUserId=${userId}`)
            get().getFollowing(localStorage.getItem("decodeSid"))
            get().getProfile(localStorage.getItem("decodeSid"))
        } catch (error) {
          console.log(error);
        }
    },
    getPost: async () => {
        try {
          const {data} = await axiosRequest.get('Post/get-posts?pageNumber=1&pageSize=20')
          set({posts:  data?.data || []})
        } catch (error) {
            console.log(error);
        }
    },
    getMyPost: async () => {
        try {
          const {data} = await axiosRequest.get('Post/get-my-posts')
          set({mypost:data?.data || []})
        } catch (error) {
            console.log(error);
        }
    },
    getProfile: async (id) => {
        try {
            const { data } = await axiosRequest.get(`UserProfile/get-user-profile-by-id?id=${id}`)
            set({profile:data ||[]})
        } catch (error) {
            console.log(error);

        }
    },
    postLike: async (id) => {
        try {
            await axiosRequest.post(`Post/like-post?postId=${id}`)
            get()
        } catch (error) {
           console.log(error);
        }
    },
    postComent: async (comment) => {
        try {
            await axiosRequest.post(`Post/add-comment` ,comment )
            get()
        } catch (error) {
           console.log(error);

        }
    },
    deleteComent: async (id) => {
      try {
          await axiosRequest.delete(`Post/delete-comment?commentId=${id}`)
          get()
      } catch (error) {
        console.log(error);
      }
    },
    postFavorite: async (id) => {
        try {
            await axiosRequest.post(`Post/add-post-favorite`, {postId:id})
            get()
        } catch (error) {
           console.log(error);
        }
    },



}))

export default useHome
