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
import { Calendar, IdCard, Lock, Mail, Phone, Text } from "lucide-react";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import { ContactProps } from "@/components/frontend/contact-us";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { FaWhatsapp } from "react-icons/fa";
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
  name: string;
  email: string;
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
useState<any>(relationships[1]);
 const [phoneCode, setPhoneCode]=useState("");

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
//Sections/Streams
const streams = [
  {
    label:"Basic 1 A",
    value:"123456"
  },
  {
    label:"Basic 1 B",
    value:"123456"
  },
  {
    label:"Basic 1 C",
    value:"123456"
  },
  {
    label:"Basic 1 D",
    value:"123456"
  },

  {
    label:"Basic 2 A",
    value:"1233377"
  },
   {
    label:"Basic 2 B",
    value:"1233377"
  },
   {
    label:"Basic 2 C",
    value:"1233377"
  },
   {
    label:"Basic 2 D",
    value:"1233377"
  },

  {
    label:"Basic 3 A",
    value:"12344456"
  },
  {
    label:"Basic 3 B",
    value:"12344456"
  },
  {
    label:"Basic 3 C",
    value:"12344456"
  },
  {
    label:"Basic 3 D",
    value:"12344456"
  },
];
const [selectedStream, setSelectedStream] =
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
//Nationality
const initialCountryLebel = "Uganda";
const initialCountry = countries.find(
  (item) => item.label === initialCountryLebel
);
const [selectedNationality, setSelectedNationality] = useState<any>
(null);
//Religion
const religions = [
  {
    label:"Catholic",
    value:"catholic",
  },
  {
    label:"Protestant",
    value:"protestant",
  },
  {
    label:"Islam",
    value:"Islam",
  },
];
const [selectedReligion, setSelectedReligion] =
useState<any>(null);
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
  const initialImage = initialData?.imageUrl || "/images/student.png";
  const [imageUrl, setImageUrl] = useState(initialImage);
 
  async function saveStudent(data: ParentProps) {
    try {
      setLoading(true);
      data.imageUrl = imageUrl;
      console.log(data)
      if (editingId) {
       // await updateCategoryById(editingId, data);
        //setLoading(false);
        //toast.success("Updated Successfully!");
        //reset();
        //router.push("/dashboard/categories");
        //setImageUrl("/placeholder.svg");
      } else {
        //await createCategory(data);
        //setLoading(false);
        //toast.success("Successfully Created!");
        //reset();
        //setImageUrl("/placeholder.svg");
        //router.push("/dashboard/categories");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }
  async function onSubmit(data: ContactProps) {
        console.log(phoneCode);
        data.phone = removeLeadingZero(data.phone)
        const phoneNumber = `${phoneCode}${data.phone}`
        console.log(data)
      }

  return (
    <form className="" onSubmit={handleSubmit(saveStudent)}>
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
                    option={selectedNationality}
                    setOption={setSelectedNationality}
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