"use client";
 
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
 
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormHeader from "../FormHeader";
import FormFooter from "../FormFooter";
import TextInput from "@/components/FormInputs/TextInput";
import TextArea from "@/components/FormInputs/TextAreaInput";
import ImageInput from "@/components/FormInputs/ImageInput";
import toast from "react-hot-toast";
import { Calendar, Hash, Lock, Mail, Phone, Text } from "lucide-react";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { ContactProps } from "@/components/frontend/contact-us";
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
export type StudentProps={
  name: string;
  email: string;
  password: string;
  imageUrl: string;
};
export default function SingleStudentForm({
  editingId,
  initialData,
}: SingleStudentFormProps) {

//Parents
const parents = [
  {
    label:"Nelson Frank",
    value:"123456",
  },
  {
    label:"John Doe",
    value:"1233377",
  },
  {
    label:"Allan Smith",
    value:"12344456",
  },
]
const [selectedParent, setSelectedParent] =
useState<any>(null);

//Class
const classes = [
  {
    label:"Basic 1",
    value:"123456",
  },
  {
    label:"Basic 2",
    value:"1233377",
  },
  {
    label:"Basic 3",
    value:"12344456",
  },
]
const [selectedClass, setSelectedClass] =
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
]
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
  } = useForm<StudentProps>({
    defaultValues: {
     name: "",
    },
  });
  const router = useRouter();
 
  const [loading, setLoading] = useState(false);
  const initialImage = initialData?.imageUrl || "/images/student.png";
  const [phoneCode, setPhoneCode]=useState("");
  const [imageUrl, setImageUrl] = useState(initialImage);
 
  async function saveStudent(data: StudentProps) {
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
        href="/students"
        parent=""
        title="Student"
        editingId={editingId}
        loading={loading}
      />
       <div className="grid grid-cols-12 gap-4 md:gap-6 py-4 md:py-8">
        <div className="lg:col-span-12 col-span-full space-y-3">
         <div className="grid gap-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Student Fisrt Name"
                    name="firstName"
                    icon={Text}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Student Last Name"
                    name="lastName"
                    icon={Text}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Email"
                    name="email"
                    type="email"
                    icon={Mail}
                  />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <FormSelectInput
                    label="Parent"
                    options={parents}
                    option={selectedParent}
                    setOption={setSelectedParent}
                    tooltipText="Add New Parent"
                    href="/dashboard/users/parents"
                    />
                    <FormSelectInput
                    label="Class"
                    options={classes}
                    option={selectedClass}
                    setOption={setSelectedClass}
                    tooltipText="Add New Class"
                    href="/dashboard/academics/classes"
                    />
                  <FormSelectInput
                    label="Stream/Section"
                    options={streams}
                    option={selectedStream}
                    setOption={setSelectedStream}
                    tooltipText="Add New Stream"
                    href="/dashboard/academics/streams"
                    />
                  </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <PhoneInput
                    register={register}
                    errors={errors}
                    label="Select Country Code"
                    name="phone"
                    tooltipText="Select Code and add your number"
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
                  <PasswordInput
                    register={register}
                    errors={errors}
                    label="Student Password"
                    name="password"
                    type="password"
                    toolTipText="To be used on the student's Portal"
                    icon={Lock}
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
                    label="Birth Certificate No."
                    name="BCN"
                    icon={Text}
                  />
                  <FormSelectInput
                    label="Religion"
                    options={religions}
                    option={selectedReligion}
                    setOption={setSelectedReligion}
                    />                    
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <FormSelectInput
                    label="Gender"
                    options={genders}
                    option={selectedGender}
                    setOption={setSelectedGender}
                    isSearchable={false}
                    />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    icon={Calendar}
                  />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="Roll No."
                    name="rollNo"
                    icon={Text}
                  />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   <div className="space-y-3">
                    <div className="grid gap-3">
                    <TextInput 
                    register={register}
                    errors={errors}
                    label="Registration No."
                    name="regNo"
                    icon={Hash}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Admission Date"
                    name="admissionDate"
                    type="date"
                    icon={Calendar}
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
                </div>
                <div className="grid">
                <ImageInput
                title="Student Profile Image"
                imageUrl={imageUrl}
                setImageUrl={setImageUrl}
                endpoint="studentProfileImage"
                className="object-contain"
                />
               </div>
               </div>
               </div>
               </div>
    {/*    <div className="lg:col-span-4 col-span-full ">
          <div className="grid auto-rows-max items-start gap-4 ">
            </div>
        </div>   */}
      </div>
      <FormFooter
        href="/students"
        editingId={editingId}
        loading={loading}
        title="Student"
        parent=""
      />
    </form>
  );
}