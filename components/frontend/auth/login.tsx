"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

import TextInput from "@/components/FormInputs/TextInput";

import CustomCarousel from "../custom-carousel";
import Logo from "@/components/logo";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import { Lock, LogIn, Mail } from "lucide-react";
import SubmitButton from "@/components/FormInputs/SubmitButton";
import { loginUser } from "@/actions/auth";
import { useUserSession } from "@/store/auth";
import { School, User } from "@/types/types";
import { getSchoolById } from "@/actions/schools";
import useSchoolStore from "@/store/school";
export type LoginInputProps = {
  email: string;
  password: string;
};
export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginInputProps>();
  const {setUser} = useUserSession();
  const {setSchool} = useSchoolStore();
  const router = useRouter();
  async function onSubmit(data: LoginInputProps) {
    try{
      setIsLoading(true)
      const sessionData = await loginUser(data);
      const role = sessionData?.user.role;
      //Fetch the school
      const school = await getSchoolById(sessionData?.user.schoolId);
      setSchool(school as School);
      //Save the Data in Zustand
      setUser(sessionData?.user as User);
      //Route the User according to the role
      setIsLoading(false);
      if(role==="SUPER_ADMIN") {
        router.push("/school-onboarding");
      }else if(role==="ADMIN"){
        router.push("/dashboard")
      } else{
        router.push("/portal");
      }
    } catch (error) {
      setIsLoading(false)
      console.log(error);
    }
  }
  return (
    <div className="w-full lg:grid h-screen lg:min-h-[600px] lg:grid-cols-2 relative ">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6 mt-10 md:mt-0">
          <div className="absolute left-1/3 top-14 md:left-5">
            <Logo />
          </div>
          <div className="grid gap-2 text-center mt-10 md: mt-0">
            <h1 className="text-3xl font-bold">Login to your Account</h1>
          </div>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            
            <TextInput
              label="Email Address"
              register={register}
              name="email"
              type="email"
              errors={errors}
              placeholder="Eg. johndoe@gmail.com"
              icon={Mail}
            />

            <PasswordInput
              icon={Lock}
              label="Password"
              register={register}
              name="password"
              type="password"
              errors={errors}
              placeholder="******"
              forgotPasswordLink="/forgot-password"
            />

            <SubmitButton
              buttonIcon={LogIn}
              title="Sign In"
              loading={isLoading}
              loadingTitle="Login to your account please wait..."
              className="cursor-pointer"
            />
          </form>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <CustomCarousel />
      </div>
    </div>
  );
}
