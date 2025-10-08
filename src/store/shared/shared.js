import { create } from "zustand";

import axiosRequest from "@/lib/axiosRequest";

export const usePostReels = create((set, get) => ({


  getPost: async () => {
    const { data } = await axiosRequest(`Post/get-posts`)
    set({ dataPost: data?.data })
  },
  addReels: async (fd) => {
    try {
      await axiosRequest.post(`Post/add-post`, fd)
      get().getPost()
    } catch (error) { }
  }

}))
