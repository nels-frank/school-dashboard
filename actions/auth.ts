"use server";

import { School, User } from "@/types/types";
import { api } from "./api";
import { cookies } from "next/headers";
import { getSchoolById } from "./schools";

export async function loginUser(data: { email: string; password: string }) {
  try {
    const response = await api.post("/login", data);
    const { user, accessToken, refreshToken } = response.data.data;
    const userData = response.data.data;
    if (!userData || !userData.user) {
      throw new Error("Invalid email or password");
    }
    await createServerSession(userData);
    const school = await getSchoolById(userData?.user.schoolId);
    await saveServerSession(school as School);
    return userData as SessionData;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.error || "Invalid email or password"
    );
  }
}

// Session data schema
interface SessionData {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Server action to create user session
export async function createServerSession(data: SessionData) {
  try {
    const cookieStore = await cookies();
    // Set cookies with appropriate expiration
    cookieStore.set("user", JSON.stringify(data.user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60, // 60 minutes (access token expiration)
    });

    cookieStore.set("accessToken", data.accessToken, {
      sameSite: "strict",
      maxAge: 60 * 60, // 60 minutes
  });

  cookieStore.set("refreshToken", data.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return { success: true };
} catch (error) {
  console.error("Session creation error:", error);
  return { success: false, error: "Invalid session data" };
   }
}
export async function saveServerSession(data: School) {
  try {
    const cookieStore = await cookies();
    // Set cookies with appropriate expiration
    cookieStore.set("school", JSON.stringify(data), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  return { success: true };
} catch (error) {
  console.error("Session creation error:", error);
  return { success: false, error: "Invalid session data" };
   }
}
// Server action to logout and clear cookies
export async function logout() {
  try {
    const cookieStore = await cookies();
    // Delete all authentication-related cookies
    cookieStore.delete("user");
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return { success: false, error: "Logout failed" };
  }
}
// Helper function to get current user from cookies (server-side)
export async function getServerUser() {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get("user");

  if (!userCookie) return null;

  try {
    const user = JSON.parse(userCookie.value);
    return user as User;
  } catch {
    return null;
  }
}
export async function getServerSchool() {
  const cookieStore = await cookies();
  const schoolCookie = cookieStore.get("school");

  if (!schoolCookie) return null;

  try {
    const school = JSON.parse(schoolCookie.value);
    return school as School;
  } catch {
    return null;
  }
}