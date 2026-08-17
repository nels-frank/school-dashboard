"use server"

import axios from "axios";
import { api } from "./api";
import { Student, StudentProps } from "@/types/types";
import { revalidatePath } from "next/cache";

export async function createStudent(data: StudentProps) {
    try {
        const response = await api.post("/students", data);
        revalidatePath("/dashboard/students");
        console.log("Submitting Student:", data);
        return response.data;       
    } catch (error) {
        if (axios.isAxiosError(error)) {
            //-Type-safe-error-handling
            const message = error.response?.data.message || "Failed to create student";
            throw new Error(message);
        }
        throw error;
    }
}

export async function deleteStudent(id:string) {
    console.log("deleted",id);
    return {
        ok:true
    }
}

export async function getAllStudents(schoolId:string) {
   try {
     const response = await api.get(`/students/school/${schoolId}`);
     const students = response.data
     return students as Student[];
   } catch (error) {
     console.log(error)
   }

}
export async function getStudentNextSequence(schoolId: string) {
   try {
     const response = await api.get(`/students/seq/school/${schoolId}`);
     const nextSeq = response.data
     console.log("API Response:", response.data);
     return nextSeq as number;
   } catch (error) {
     console.log(error)
   }
}