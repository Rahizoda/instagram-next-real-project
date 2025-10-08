import axiosRequest from '@/lib/axiosRequest'
import { create } from "zustand"

export const useSubscribers = create((set, get) => ({
  data: [],
  loading: false,
  error: "",

  getSubscribers: async () => {
    set({ loading: true }) 
    try {
      const res = await axiosRequest.get(
        "FollowingRelationShip/get-subscribers?UserId=c0b42678-617a-4213-b8eb-19e14c3dd5c5" 
      )

      let arr = []
      for (let i = 0; i < res.data.data.length; i++) {
        const item = res.data.data[i]
        try {
          const followCheck = await axiosRequest.get(
            "/UserProfile/get-is-follow-user-profile-by-id?followingUserId=" +
              item.userShortInfo.userId
          )
          item.userShortInfo.isSubscriber = followCheck.data.data.isSubscriber
        } catch (err2) {
          console.log("ошибка проверки подписки ", err2)
        }
        arr.push(item)
      }

      set({ data: arr, loading: false })
    } catch (e) {
      console.log("ошибка при получении подписчиков", e)
      set({ error: "Не получилось загрузить подписчиков", loading: false })
    }
  },

  followToUser: async (id, subscribed) => {
    try {
      if (subscribed === true) {
        await axiosRequest.delete(
          "/FollowingRelationShip/delete-following-relation-ship?followingUserId=" +
            id
        )
        get().getSubscribers()
      } else {
        await axiosRequest.post(
          "/FollowingRelationShip/add-following-relation-ship?followingUserId=" +
            id
        )
        get().getSubscribers()
      }
    } catch (err) {
      console.log("ошибка подписки/отписки", err)
      // просто откатываем, без аккуратного состояния
      set((st) => ({
        data: st.data.map((u) => {
          if (u.userShortInfo.userId === id) {
            u.userShortInfo.isSubscriber = subscribed
          }
          return u
        }),
      }))
    }
  },
}))

export const usePosts = create((set) => ({
  data: [],
  loading: false,
  error: "",

  getPosts: async () => {
    set({ loading: true })
    try {
      const res = await axiosRequest.get(
        "/Post/get-post-by-id?id=" + localStorage.getItem("userID")
      )
      console.log("посты:", res.data)
      set({ data: res.data.data, loading: false })
    } catch (err) {
      console.log("ошибка загрузки постов", err)
      set({ error: "Не удалось загрузить посты", loading: false })
    }
  },
}))
