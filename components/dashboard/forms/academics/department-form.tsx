"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Check, Pencil, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import TextInput from "@/components/FormInputs/TextInput";
import SubmitButton from "@/components/FormInputs/SubmitButton";
import { DepartmentCreateProps } from "@/types/types";
import { createDepartment } from "@/actions/department";
import { useRouter } from "next/navigation";
import useSchoolStore from "@/store/school";
 
export type DepartmentProps={
    name: string
}
export default function DepartmentForm({
  userId,
  initialContent,
  editingId,
}: {
  userId?: string;
  initialContent?: string;
  editingId?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DepartmentCreateProps>({
    defaultValues: {
      name: initialContent || "",
    },
  });
 
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const {school} = useSchoolStore();
 
  async function saveDepartment(data: DepartmentCreateProps) {
    //data.userId = userId;
     data.schoolId = school?.id?? "";
    try {
      setLoading(true);
      if (editingId) {
       // await updateFolderById(editingId, data);
        //setLoading(false);
       // toast.success("Updated Successfully!");
      } else {
       const res = await createDepartment(data);
        setLoading(false);
        toast.success("Department successfully Created!");
        reset()
        router.refresh();
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }
  return (
    <div>
      <div className="py-1">
       <Dialog>
          <DialogTrigger asChild>
            {editingId ? (
              <button title="Edit Folder" className="text-blue-600">
                <Pencil className="w-4 h-4 " />
              </button>
            ) : (
            <TooltipProvider>
              <Tooltip>
                <DialogTrigger asChild>
                  <TooltipTrigger asChild>
                    <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 cursor-pointer"
                    >
                   <Plus className="h-4 w-4" />
                   <span className="sr-only">Add New Department</span>
                   </Button>
                 </TooltipTrigger>
                </DialogTrigger>
                <TooltipContent>
                <p>Add New Department</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            )}
         </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Edit Department" : "Add New Departement"}
              </DialogTitle>
              {/* <DialogDescription>
                Please Write your Comment here, with respect
              </DialogDescription> */}
            </DialogHeader>
            <form className="" onSubmit={handleSubmit(saveDepartment)}>
              <div className="">
                <div className="space-y-3">
                  <div className="grid gap-3">
                    <TextInput
                      register={register}
                      errors={errors}
                      label=""
                      name="name"
                      icon={Check}
                    />
                    
                  </div>
                </div>
                <div className="py-3">
                   <SubmitButton
                    title={editingId ? "Update" : "Add"}
                    loading={loading}
                    className="cursor-pointer"
                   />
                </div>
              </div>
            </form>
          </DialogContent>
       </Dialog>
      </div>
    </div>
  );
}