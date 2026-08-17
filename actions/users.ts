"use server"

import axios from "axios";
import { api } from "./api";

import { revalidatePath } from "next/cache";
import { UserCreateProps, UserRole } from "@/types/types";

export async function createUser(data: UserCreateProps) {
  try {
    const response = await api.post("/register", data);

    // Automatically login the newly created school admin
    const loginResponse = await api.post("/login", {
      email: data.email,
      password: data.password,
    });

    return loginResponse.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to create user";
      throw new Error(message);
    }

    throw error;
  }
}
export async function getProfileId(userId: string, role: UserRole) {
  try {
       const response = await api.get(`/users/${userId}?role=${role}`);
       const profileData = response.data;
       return profileData.id as string;
     } catch (error) {
       console.log(error);
     }
}