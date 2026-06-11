"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormHeader from "../FormHeader";
import FormFooter from "../FormFooter";
import TextInput from "@/components/FormInputs/TextInput";
import TextArea from "@/components/FormInputs/TextAreaInput";
import ImageInput from "@/components/FormInputs/ImageInput";
import toast from "react-hot-toast";
import { Calendar, IdCard, Lock, Mail, Phone, Send, Text } from "lucide-react";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import { ContactProps } from "@/components/frontend/contact-us";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { FaWhatsapp } from "react-icons/fa";
import SubmitButton from "@/components/FormInputs/SubmitButton";
const removeLeadingZero = (phoneNumber:string) => {
  const numberStr=phoneNumber.toString();
  if (numberStr.startsWith('0')) {
    return numberStr.substring(1);
  }
  return numberStr;
};
 
export type ParentProps={
  name: string;
  email: string;
  password: string;
  imageUrl: string;
};
export default function SchoolOnboardingForm() {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ParentProps>({
    defaultValues: {
     name: "",
    },
  });
  const router = useRouter();
 
  const [loading, setLoading] = useState(false);
  const initialImage = "/images/logo2.JPG";
  const [imageUrl, setImageUrl] = useState(initialImage);
 
  async function saveStudent(data: ParentProps) {
    try {
      setLoading(true);
      data.imageUrl = imageUrl;
      console.log(data);
      //await createCategory(data);
      //setLoading(false);
      //toast.success("Successfully Created");
      //reset();
      //setImageUrl("/placeholder.svg");
      //router.push("/dashboard/categories");     
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  return (
    <form className="" onSubmit={handleSubmit(saveStudent)}>
      <div className="text-center">
      <h2 className="scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-3xl">
      Welcome to SchoolPro
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-2">
      Complete your school's profile to get started with SchoolPro,
      </p>
      </div>
      <div className="grid grid-cols-12 gap-6 py-6">
          <div className="lg:col-span-12 col-span-full space-y-3">
             <div className="grid gap-6">
                <div className="grid gap-3">                  
                     <TextInput
                    register={register}
                    errors={errors}
                    label="School Name"
                    name="name"
                    icon={Text}
                  />
                  </div>

                  <div className="grid">
                    <ImageInput
                      title="Customise your School Logo"
                      imageUrl={imageUrl}
                      setImageUrl={setImageUrl}
                      endpoint="schoolLogo"
                      className="object-contain"
                      size="sm"
                    />
                </div>    
              </div>
            </div>
          </div>
          <SubmitButton
            buttonIcon={Send}
            title="Register School"
            loading={loading}
            loadingTitle="Creating please wait..."
            className="cursor-pointer"
            />
    </form>
  );
}