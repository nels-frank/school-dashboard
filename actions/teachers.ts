"use server"

import axios from "axios";
import { api } from "./api";
import { Teacher, TeacherCreateProps } from "@/types/types";
import { revalidatePath } from "next/cache";
import { id } from "date-fns/locale";


export async function createTeacher(data: TeacherCreateProps) {
    try {
        const response = await api.post("/teachers", data);
        revalidatePath("/dashboard/users/teachers");
        return response.data;       
    } catch (error) {
        if (axios.isAxiosError(error)) {
            //-Type-safe-error-handling
            const message = error.response?.data.message || "Failed to create teacher";
            throw new Error(message);
        }
        throw error;
    }
}

export async function deleteTeachers(employeeid:string) {
    console.log("deleted",id);
    return {
        ok:true
    }
}

export async function getAllTeachers(schoolId: string) {
   try {
     const response = await api.get(`/teachers/school/${schoolId}`);
     const teachers = response.data
     return teachers as Teacher[];
   } catch (error) {
     console.log(error)
   }
}