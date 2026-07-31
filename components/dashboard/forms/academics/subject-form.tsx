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
import { SubjectCreateProps } from "@/types/types";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { DepartmentOption } from "../../academics/subject-listing";
import { createSubject } from "@/actions/subjects";
import { useRouter } from "next/navigation";
import useSchoolStore from "@/store/school";
 
export type DepartmentProps={
    name: string
}
export default function SubjectForm({
  initialContent,
  editingId,
  departments
}: {
  userId?: string;
  initialContent?: string;
  editingId?: string;
  departments: DepartmentOption[]
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubjectCreateProps>({
    defaultValues: {
      name: initialContent || "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<any>(null);
  const types = [
  {
    label:"THEORY",
    value:"THEORY",
  },
  {
    label:"PRACTICAL",
    value:"PRACTICAL",
  }, 
  {
    label:"BOTH",
    value:"BOTH",
  }, 
];
const [selectedType, setSelectedType] =
useState<any>(null);
  const categories = [
  {
    label:"CORE",
    value:"CORE",
  },
  {
    label:"ADDITIONAL",
    value:"ADDITIONAL",
  },
  {
    label:"VACATIONAL",
    value:"VACATIONAL",
  },
   {
    label:"LANGUAGE",
    value:"LANGUAGE",
  },
  {
    label:"EXTRA_CURRICULAR",
    value:"EXTRA_CURRICULAR",
  },
  
];
const [selectedCategory, setSelectedCategory] =
useState<any>(null);

  const router = useRouter();
  const {school} = useSchoolStore();
  async function onSubmit(data: SubjectCreateProps) {
    //data.userId = userId;
    data.schoolId = school?.id ?? "";
    data.departmentId=selectedDepartment.value;
    data.category=selectedCategory.value;
    data.type=selectedType.value;
    try {
      setLoading(true);
      if (editingId) {
       // await updateFolderById(editingId, data);
        //setLoading(false);
       // toast.success("Updated Successfully!");
      } else {
       const res = await createSubject(data);
        setLoading(false);
        toast.success("Subject successfully Created!");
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
                   <span className="sr-only">Add New Subject</span>
                   </Button>
                 </TooltipTrigger>
                </DialogTrigger>
                <TooltipContent>
                <p>Add New Subject</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            )}
         </DialogTrigger>
         <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Edit Subjecte" : "Add New Subject"}
              </DialogTitle>
              {/* <DialogDescription>
                Please Write your Comment here, with respect
              </DialogDescription> */}
            </DialogHeader>
            <form className="" onSubmit={handleSubmit(onSubmit)}>
              <div className="">
                  <div className="grid gap-3">
                    <TextInput
                      register={register}
                      errors={errors}
                      label=""
                      name="name"
                      icon={Check}
                    />
                    <div className="grid md:grid-cols-2 gap-3">
                    <TextInput
                      register={register}
                      errors={errors}
                      label="Subject Code"
                      name="code"
                      placeholder="MATH101"
                      icon={Check}
                    />
                    <TextInput
                      register={register}
                      errors={errors}
                      label="Short Name"
                      name="shortName"
                      placeholder="Maths"
                      icon={Check}
                    />
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                    <FormSelectInput
                    label="Subject Category"
                    options={categories}
                    option={selectedCategory}
                    setOption={setSelectedCategory}
                    isSearchable={false}
                    />
                    <FormSelectInput
                    label="Subject Category"
                    options={types}
                    option={selectedType}
                    setOption={setSelectedType}
                    isSearchable={false}
                    />
                    </div>
                    <div className="grid gap-3">
                    <FormSelectInput
                    label="Department"
                    options={departments}
                    option={selectedDepartment}
                    setOption={setSelectedDepartment}
                    isSearchable={false}
                    tooltipText="Add New Department"
                    href="/dashboard/academics/departments"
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