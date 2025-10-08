import { create } from "zustand";

import axiosRequest from "@/lib/axiosRequest";

const useUserChatStore = create((set, get) => ({
  dataUser: [],
  dataUserById: [],
  dataAl: [],

  getUs: async () => {
    try {
      const { data } = await axiosRequest.get("Chat/get-chats");
      set({ dataUser: data?.data || [] });
    } catch (error) { console.error(error) }
  },

  getUsById: async (id) => {
    try {
      const { data } = await axiosRequest.get(`Chat/get-chat-by-id?chatId=${id}`)
      set({ dataUserById: data || [] })
    } catch (error) { console.error(error) }
  },

  sendMassage: async (obj) => {
    try {
      await axiosRequest.put(`Chat/send-message`, obj)
      get().getUs()

    } catch (error) {
      console.error(error)
    }
  },

  getAlUs: async () => {
    try {
      const { data } = await axiosRequest(`User/get-users`)
      set({ dataAl: data || [] })
    } catch (error) { console.error(error) }
  },

  postUserChat: async (id) => {
    try {
      await axiosRequest.post(`Chat/create-chat?receiverUserId=${id}`)
      get().getUs()
    } catch (error) { console.error(error) }
  },

  delMasage: async (id, id2) => {
    try {
      await axiosRequest.delete(`Chat/delete-message?massageId=${id}`)
      get().getUsById(id2)
    } catch (error) { }
  },
  delChat: async (id) => {
    try {
      await axiosRequest.delete(`Chat/delete-chat?chatId=${id}`)
      get().getUs().getUsById()
    } catch (error) {

    }
  }
}));

export default useUserChatStore;
