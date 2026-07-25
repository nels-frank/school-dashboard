"use server";

import axios from "axios"
import { SchoolProps } from "@/components/dashboard/forms/school/school-onboarding-form";
import { api } from "./api";
import { revalidatePath } from "next/cache";
import { School } from "@/types/types";

export async function createSchool(data: SchoolProps) {
    try {
        const response = await api.post("/schools", data);
        revalidatePath("/dashboard/admin/schools");
        return response.data.data as School;       
    } catch (error) {
        if (axios.isAxiosError(error)) {
            //-Type-safe-error-handling
            const message = error.response?.data.message || "Failed to create School";
            throw new Error(message);
        }
        throw error;
    }
}