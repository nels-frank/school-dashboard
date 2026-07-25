"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import TextInput from "../FormInputs/TextInput";
import SubmitButton from "../FormInputs/SubmitButton";
import { Flag, Globe, Mail, Package, Phone, School, Send, Text, User, UserCog } from "lucide-react";
import { Global } from "recharts";
import TextArea from "../FormInputs/TextAreaInput";
import PhoneInput from "../FormInputs/PhoneInput";
import FormSelectInput from "../FormInputs/FormSelectInput";
import { countries } from "@/countries";
import { Select } from "../ui/select";
import toast from "react-hot-toast";
import { createContact } from "@/actions/admin";

const removeLeadingZero = (phoneNumber:string) => {
  const numberStr=phoneNumber.toString();
  if (numberStr.startsWith('0')) {
    return numberStr.substring(1);
  }
  return numberStr;
};
export type ContactProps = {
  fullName: string;
  email: string;
  phone: string;
  school: string;
  country: string;
  schoolPage: string;
  students: number;
  role: string;
  media: string;
  message: string;
};
const ContactForm: React.FC = () => {
const [loading, setLoading] = useState(false);
const [phoneCode, setPhoneCode]=useState("+234");
const [selectedCountry, setSelectedCountry] = useState<any>
(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactProps>();
  const roles =[
    {
      label:"Management",
      value:"Management",
    },
     {
      label:"Administrator",
      value:"Administrator",
    },
    {
      label:"Head Teacher",
      value:"Headteacher",
    },
    {
      label:"PTA",
      value:"PTA",
    },
    {
      label:"Reseller",
      value:"Reseller",
    },
     {
      label:"Other",
      value:"Other",
    },
  ];
  const media = [
    {
      label:"Blog",
      value:"blog",
    },
     {
      label:"Friend",
      value:"friend",
    },
     {
      label:"Other",
      value:"other",
    },
  ];
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [selectedMedia, setMedia] = useState<any>(null);
  //There dropdown selections are pulled to the database    
  async function onSubmit(data: ContactProps) {
    console.log(phoneCode);
    data.phone = removeLeadingZero(data.phone);
    data.phone = `${phoneCode}${data.phone}`;
    data.country = selectedCountry.label;
    data.role = selectedRole.value;
    data.media = selectedMedia.value;
    data.students=Number(data.students);
    console.log(data);
       try {
      setLoading(true);
      const res = await createContact(data);
      console.log(res)
      setLoading(false);
      toast.success("Your Request has been Successfully Submitted!");
      reset();
      //setImageUrl("/placeholder.svg");
      //router.push("/dashboard/categories");     
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }
 
const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  return (
    <section className="bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Contact Options */}
          <div className="hidden md:flex md:flex-col space-y-4">
            {/* Sales Contact Card */}
            <div className="bg-green-800 text-white p-6 rounded-2xl">
              <h3 className="font-semibold text-xl mb-2">
                Speak to someone in sales
              </h3>
              <p className="text-sm mb-4 py-4">
                To create a more value-added solution, it is essential to
                have an analysis of the possibilities of improvement.
              </p>
              <button className="bg-white text-green-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition duration-300">
                Book Appointment
              </button>
            </div>

            {/* Team Contact Card */}
            <div className="bg-lime-400 p-6 rounded-2xl">
              <h3 className="font-semibold mb-2 text-xl">
                Contact our team
              </h3>
              <p className="text-sm mb-4 py-4">
                To create a more value-added solution, it is essential to
                have an analysis of the possibilities of improvement.
              </p>
              <button className="bg-green-800 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition duration-300">
                Send a Mail
              </button>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-2xl shadow">
            <h3 className="text-2xl text-center font-semibold mb-2">
              Tell us about your institution and requirements
            </h3>
            <p className="text-muted-foreground text-sm 
            text-center px-4 py-2 mb-2 max-w-xl mx-auto">
              Our team will reach out within 24 hours to 
              schedule a personalized 
              demo and discuss your spceific needs.
            </p>
            {submitStatus === "success" && (
              <div className="mb-2 p-4 bg-green-100 text-green-700 rounded-lg">
                Thank you! Your message has been sent successfully.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
                An error occurred. Please try again.
              </div>
            )}

            <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
              
                        <TextInput
                          label="Your Full Name"
                          register={register}
                          name="fullName"
                          errors={errors}
                          placeholder="Nelson Frank"
                          icon={Text}
                        />
                        <div className="grid md:grid-cols-2 gap-4">
                        <TextInput
                          label="Email Address"
                          register={register}
                          name="email"
                          type="email"
                          errors={errors}
                          placeholder="nelsonfrank@gmail.com"
                          icon={Mail}
                        />
                        <PhoneInput
                          register={register}
                          errors={errors}
                          label="Select Country Code"
                          name="phone"
                          tooltipText="Select Code and add your number"
                          placeholder="Enter Phone number"
                          setPhoneCode={setPhoneCode}
                          icon={Phone}
                        />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                        <TextInput
                          label="School Name"
                          register={register}
                          name="school"
                          errors={errors}
                          placeholder="Nels High School"
                          icon={School}
                        />

                        <FormSelectInput
                          label="countries"
                          options={countries}
                          option={selectedCountry}
                          setOption={setSelectedCountry}
                        />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                        <TextInput
                          label="School Website/Social Media Page(fb,linkedin)"
                          register={register}
                          name="schoolPage"
                          errors={errors}
                          placeholder="https://www.nelshighschool.com"
                          icon={Globe}
                        />
                        <TextInput
                          label="Number of Students"
                          register={register}
                          name="students"
                          errors={errors}
                          placeholder="300"
                          type="Number"
                          icon={User}
                        />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                        <FormSelectInput
                          label="Roles"
                          options={roles}
                          option={selectedRole}
                          setOption={setSelectedRole}
                        />
                        <FormSelectInput
                          label="How did you hear about us"
                          options={media}
                          option={selectedMedia}
                          setOption={setMedia}
                        />
                        </div>
                        <TextArea
                          label="Please share with us the key pain points you want to solve"
                          register={register}
                          name="message"
                          errors={errors}
                        />
                        
                        <SubmitButton
                          buttonIcon={Send}
                          title="Submit"
                          loading={loading}
                          loadingTitle="Sending in please wait..."
                        />
                      </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
