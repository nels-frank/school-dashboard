"use server"

import axios from "axios";
import { api } from "./api";
import { Subject, SubjectBrief, SubjectCreateProps} from "@/types/types";
import { revalidatePath } from "next/cache";

export async function createSubject(data: SubjectCreateProps) {
    try {
        const response = await api.post("/subjects", data);
        revalidatePath("/dashboard/academics/subjects");
        return response.data;       
    } catch (error) {
        if (axios.isAxiosError(error)) {
            //-Type-safe-error-handling
            const message = error.response?.data.message || "Failed to create Subjects";
            throw new Error(message);
        }
        throw error;
    }
}

export async function deleteSubject(id:string) {
    console.log("deleted",id);
    return {
        ok:true,
    }
}

export async function getAllSubjects(schoolId:string) {
   try {
     const response = await api.get(`/subjects/school/${schoolId}`);
     const subjects = response.data
     return subjects as Subject[];
   } catch (error) {
     console.log(error)
   }
}
export async function getBriefSubjects(schoolId: string) {
   try {
     const response = await api.get(`/subjects/brief/${schoolId}`);
     const subjectsBrief = response.data
     return subjectsBrief as SubjectBrief[];
   } catch (error) {
     console.log(error)
   }
}