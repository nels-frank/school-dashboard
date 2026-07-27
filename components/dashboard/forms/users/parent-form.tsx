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
import { Calendar, IdCard, Lock, Phone, Text } from "lucide-react";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { FaWhatsapp } from "react-icons/fa";
import { createParent } from "@/actions/parents";

const removeLeadingZero = (phoneNumber:string) => {
  const numberStr=phoneNumber.toString();
  if (numberStr.startsWith('0')) {
    return numberStr.substring(1);
  }
  return numberStr;
};
 
export type SelectOptionProps = {
  label: string;
  value: string;
};
type SingleStudentFormProps = {
  editingId?: string | undefined;
  initialData?: any | undefined | null;
};
export type ParentProps={
  title: string;
  firstName: string;
  lastName: string;
  relationship: string;
  NIN: string;
  gender: string;
  dob: string;
  phone: string;
  nationality: string;
  state: string;
  email: string;
  whatsapNo: string;
  contactMethod: string;
  occupation: string;
  address: string;
  password: string;
  imageUrl: string;
};
export default function ParentForm({
  editingId,
  initialData,
}: SingleStudentFormProps) {

//Parents
const relationships = [
  {
    label:"Mother",
    value:"Mother",
  },
  {
    label:"Father",
    value:"Father",
  },
  {
    label:"Guardian",
    value:"Guardian",
  },
  {
    label:"Other",
    value:"Other",
  },
];
const [selectedRelationship, setSelectedRelationship] =
useState<any>(null);
 
//Titles
const titles = [
  {
    label:"Mr",
    value:"Mr",
  },
  {
    label:"Mrs",
    value:"Mrs",
  },
  {
    label:"Dr",
    value:"Dr",
  },
  {
    label:"Prof",
    value:"Prof",
  },
  {
    label:"Hon",
    value:"Hon",
  },
  {
    label:"Bar",
    value:"Bar",
  },
  {
    label:"Arch",
    value:"Arch",
  },
  {
    label:"Engr",
    value:"Engr",
  },
];
const [selectedTitle, setSelectedTitle] =
useState<any>(null);

//Class
const contactMethods = [
  {
    label:"Phone",
    value:"Phone",
  },
  {
    label:"Email",
    value:"Email",
  },
  {
    label:"Whatsap",
    value:"Whatsapp",
  },
];
const [selectedMethod, setSelectedMethod] =
useState<any>(null);

//Gender
const genders = [
  {
    label:"MALE",
    value:"MALE",
  },
  {
    label:"FEMALE",
    value:"FEMALE",
  },
];
const [selectedGender, setSelectedGender] =
useState<any>(null);

const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ParentProps>({
    defaultValues: {
     firstName: "",
    },
  });
  const router = useRouter();
 
  const [loading, setLoading] = useState(false);
  const [phoneCode, setPhoneCode]=useState("+234");
  const [selectedCountry, setSelectedCountry] = useState<any>
  (null);
  const initialImage = initialData?.imageUrl || "/images/student.png";
  const [imageUrl, setImageUrl] = useState(initialImage);
 
  async function onSubmit(data: ParentProps) {
    try {
      setLoading(true);
      data.imageUrl = imageUrl;
      //console.log(phoneCode);
      data.phone = removeLeadingZero(data.phone);
      data.whatsapNo = removeLeadingZero(data.whatsapNo);
      data.phone = `${phoneCode}${data.phone}`;
      data.whatsapNo=`${phoneCode}${data.whatsapNo}`;
      data.nationality = selectedCountry.label;
      data.title = selectedTitle.value;
      data.relationship = selectedRelationship.value;
      data.gender = selectedGender.value;
      data.contactMethod = selectedMethod.value;
      if (editingId) {
       // await updateCategoryById(editingId, data);
        //setLoading(false);
        //toast.success("Updated Successfully!");
        //reset();
        //router.push("/dashboard/categories");
        //setImageUrl("/placeholder.svg");
      } else {
        const res = await createParent(data);
        setLoading(false);
        toast.success("Parent Successfully Created!");
        reset();
        //setImageUrl("/images/student.png");
        router.push("/dashboard/users/parents");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  return (
    <form className="" onSubmit={handleSubmit(onSubmit)}>
      <FormHeader
        href="/parents"
        parent="users"
        title="Parent"
        editingId={editingId}
        loading={loading}
      />
      <div className="grid grid-cols-12 gap-6 py-8">
          <div className="lg:col-span-12 col-span-full space-y-3">
             <div className="grid gap-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <FormSelectInput
                    label="Title"
                    options={titles}
                    option={selectedTitle}
                    setOption={setSelectedTitle}
                    />
                     <TextInput
                    register={register}
                    errors={errors}
                    label="First Name"
                    name="firstName"
                    icon={Text}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Last Name"
                    name="lastName"
                    icon={Text}
                  />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <FormSelectInput
                    label="Relationship"
                    options={relationships}
                    option={selectedRelationship}
                    setOption={setSelectedRelationship}
                    />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="National ID/Passport"
                    name="NIN"
                    icon={IdCard}
                  />
                  <FormSelectInput
                    label="Gender"
                    options={genders}
                    option={selectedGender}
                    setOption={setSelectedGender}
                    isSearchable={false}
                    />
                  </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    icon={Calendar}
                  />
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
                  <FormSelectInput
                    label="Nationality"
                    options={countries}
                    option={selectedCountry}
                    setOption={setSelectedCountry}
                    />
                </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">     
                  <TextInput
                    register={register}
                    errors={errors}
                    label="State"
                    name="state"
                    icon={Text}
                  />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="Email"
                    name="email"
                    type="email"
                    icon={Lock}
                  />  
                  <PhoneInput
                    register={register}
                    errors={errors}
                    label="Select Country Code"
                    name="whatsapNo"
                    tooltipText="Select Code and add your Whatsapp number"
                    placeholder="Whatsap number"
                    setPhoneCode={setPhoneCode}
                    icon={FaWhatsapp}
                    />                                  
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   <div className="space-y-3">
                  <div className="grid gap-3">
                    <FormSelectInput
                    label="Preferred Contact Method"
                    options={contactMethods}
                    option={selectedMethod}
                    setOption={setSelectedMethod}
                    isRequired={true}
                    />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Occupation"
                    name="occupation"
                    icon={Lock}
                  />   
                  </div>
                  <div className="grid gap-3">
                  <TextArea
                    register={register}
                    errors={errors}
                    label="Address"
                    name="address"
                  />
                </div>
                <div>
                  <PasswordInput
                    register={register}
                    errors={errors}
                    label="Parent Password"
                    name="password"
                    type="password"
                    toolTipText="Password will be used by the Parent 
                    on the Portal"
                    icon={Lock}
                  /> 
                </div>
                </div>
                <div className="grid">
                    <ImageInput
                      title="Parent Profile Image"
                      imageUrl={imageUrl}
                      setImageUrl={setImageUrl}
                      endpoint="parentProfileImage"
                      className="object-contain"
                    />
                 </div>
                </div>    
              </div>
            </div>
          </div>
      <FormFooter
        href="/parents"
        editingId={editingId}
        loading={loading}
        title="Parent"
        parent="users"
      />
    </form>
  );
}