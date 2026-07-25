"use server"

import { ParentProps } from "@/components/dashboard/forms/users/parent-form";
import axios from "axios";
import { api } from "./api";
import { Contact, Parent, Student } from "@/types/types";
import { StudentProps } from "@/components/dashboard/forms/students/student-form";
import { revalidatePath } from "next/cache";


export async function createStudent(data: StudentProps) {
    try {
        const response = await api.post("/students", data);
        revalidatePath("/dashboard/students");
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

export async function getAllStudents() {
   try {
     const response = await api.get("/students");
     const students = response.data
     return students as Student[];
   } catch (error) {
     console.log(error)
   }

}
export async function getStudentNextSequence() {
   try {
     const response = await api.get("/students/seq");
     const nextSeq = response.data
     return nextSeq as number;
   } catch (error) {
     console.log(error)
   }
}