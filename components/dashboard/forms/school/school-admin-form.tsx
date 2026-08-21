"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import TextInput from "@/components/FormInputs/TextInput";
import toast from "react-hot-toast";
import { Lock, Mail, Phone, Send, User } from "lucide-react";
import SubmitButton from "@/components/FormInputs/SubmitButton";
import { School, UserCreateProps } from "@/types/types";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import { createUser } from "@/actions/users";
import { createServerSession } from "@/actions/auth";
import { useUserSession } from "@/store/auth";
import { getSchoolById } from "@/actions/schools";
import useSchoolStore from "@/store/school";
import PhoneInput from "@/components/FormInputs/PhoneInput";

const removeLeadingZero = (phoneNumber:string) => {
  const numberStr=phoneNumber.toString();
  if (numberStr.startsWith('0')) {
    return numberStr.substring(1);
  }
  return numberStr;
};
 
export type SchoolProps={
  name: string;
  logo: string
};

export default function SchoolAdminForm({schoolId, schoolName}:{schoolId:string, schoolName:string}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserCreateProps>({
    defaultValues: {
     name: "",
    },
  });
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [phoneCode, setPhoneCode]=useState("+234");

  const { setUser } = useUserSession();
  const { setSchool } = useSchoolStore();

  async function saveSchool(data: UserCreateProps) {
    try {
      setLoading(true);
      data.phone = removeLeadingZero(data.phone ?? "");
      data.phone = `${phoneCode}${data.phone}`;
      data.schoolId = schoolId;
      data.schoolName = schoolName;
      data.role="ADMIN";
      console.log(data);
      const sessionData = await createUser(data);

// Replace the current SUPER_ADMIN session
await createServerSession(sessionData);
// Fetch the school
const school = await getSchoolById(sessionData.user.schoolId);
setSchool(school as School);
// Save the user
setUser(sessionData.user);
setLoading(false);
toast.success("Admin Successfully Created");
reset();
router.replace("/dashboard");     
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  return (
    <form className="" onSubmit={handleSubmit(saveSchool)}>
      <div className="text-center">
      <h2 className="scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-3xl">
      Welcome to Nelson Madelas Schools
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-2">
      Create the Admin for this School
      </p>
      </div>
      <div className="grid grid-cols-12 gap-6 py-6">
          <div className="lg:col-span-12 col-span-full space-y-3">
             <div className="grid gap-6">
                <div className="grid md: grid-cols-2 gap-3">                  
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Admin Name"
                    name="name"
                    icon={User}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Admin Email"
                    name="email"
                    type="email"
                    icon={Mail}
                  />
                  </div>

                <div className="grid md: grid-cols-2 gap-3">                  
                  <PhoneInput
                  register={register}
                  errors={errors}
                  label="Select Country Code"
                  name="phone"
                  tooltipText="Select Code and add your phone number"
                  placeholder="Phone number"
                  setPhoneCode={setPhoneCode}
                  icon={Phone}
                />

                  <PasswordInput
                    register={register}
                    errors={errors}
                    label="Admin Password"
                    name="password"
                    type="password"
                    icon={Lock}
                  /> 
                  </div>   
              </div>
            </div>
          </div>
          <SubmitButton
            buttonIcon={Send}
            title="Create School Admin"
            loading={loading}
            loadingTitle="Creating please wait..."
            className="cursor-pointer"
            />
    </form>
  );
}