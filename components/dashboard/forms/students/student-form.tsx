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
import { Calendar, Hash, Lock, Mail, Phone, Text } from "lucide-react";
import PasswordInput from "@/components/FormInputs/PasswordInput";
import FormSelectInput from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { Class, Parent } from "@/types/types";
import { createStudent } from "@/actions/students";
import RadioInput from "@/components/FormInputs/RadioInput";
import { generateRegistrationNumber } from "@/lib/generateRegNo";
import { generateRollNumber } from "@/lib/generateRollNo";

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
  classes: Class[];
  parents: Parent[];
  nextSeq: number
};
export type StudentProps={
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  parentId: string;
  studentType:string;
  classId: string;
  streamId: string;
  password: string;
  phone: string;
  state: string;
  BCN: string;
  nationality: string;
  religion: string;
  gender: string;
  dob: string;
  rollNo: string;
  regNo: string;
  admissionDate: string;
  address: string;
  imageUrl: string;
};

export default function SingleStudentForm({
  editingId,
  initialData,
  classes,
  parents,
  nextSeq,
}: SingleStudentFormProps) {

//Parents
const parentsOptions = parents.map((parent) => {
  return{
    label: `${parent.firstName} ${parent.lastName}`,
    value:parent.id
  }
});
const [selectedParent, setSelectedParent] =
useState<any>(null);

//How to call the created Class from DB
const classOptions = classes.map((item)=>{
  return {
    label:item.title,
    value: item.id
  }
});
const [selectedClass, setSelectedClass] =
useState<any>(classOptions);
const classId = selectedClass.value??""
const streams =classes.find((item)=>item.id===classId)?.
streams||[]
//Pulling Streams From Selected Class
const streamsOptions = streams.map((item)=>{
  return{
    label:item.title,
    value:item.id
  }
})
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
  const [phoneCode, setPhoneCode]=useState("+234");
  const [selectedCountry, setSelectedCountry] = useState<any>
  (null);
  const initialImage = initialData?.imageUrl || "/images/student.png";
  const [imageUrl, setImageUrl] = useState(initialImage);
  
  const studentTypes =[
    {
      label:"Private Student",
      id:"PS"
    },
    {
      label:"Sponsored Student",
      id:"SS"
    }
  ]
 
  async function onSubmit(data: StudentProps) {
    try {
      setLoading(true);
      data.imageUrl = imageUrl;
      console.log(phoneCode);
      data.phone = removeLeadingZero(data.phone);
      data.phone = `${phoneCode}${data.phone}`;
      data.parentId = selectedParent.value;
      data.classId = selectedClass.value;
      data.streamId = selectedStream.value
      data.nationality = selectedCountry.label;
      data.religion = selectedReligion.value;
      data.gender = selectedGender.value;
      console.log(data)
      if (editingId) {
       // await updateCategoryById(editingId, data);
        //setLoading(false);
        //toast.success("Updated Successfully!");
        //reset();
        //router.push("/dashboard/categories");
        //setImageUrl("/placeholder.svg");
      } else {
        const rollNo = generateRollNumber();
        const studentType = data.studentType as "PS"|"SS"
        const regNo = generateRegistrationNumber("BU", studentType,
        nextSeq);
        data.rollNo = rollNo;
        data.regNo = regNo;
        const res = await createStudent(data);
        setLoading(false);
        toast.success("Student Successfully Created!");
         reset();
        //setImageUrl("/placeholder.svg");
        router.push("/dashboard/students");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  return (
    <form className="" onSubmit={handleSubmit(onSubmit)}>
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
                    options={parentsOptions}
                    option={selectedParent}
                    setOption={setSelectedParent}
                    tooltipText="Add New Parent"
                    href="/dashboard/users/parents"
                    />
                    <FormSelectInput
                    label="Class"
                    options={classOptions}
                    option={selectedClass}
                    setOption={setSelectedClass}
                    tooltipText="Add New Class"
                    href="/dashboard/academics/classes"
                    />
                  <FormSelectInput
                    label="Stream/Section"
                    options={streamsOptions}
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
                    option={selectedCountry}
                    setOption={setSelectedCountry}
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
                    label="Admission Date"
                    name="admissionDate"
                    type="date"
                    icon={Calendar}
                  />

                    {/* <TextInput
                    register={register}
                    errors={errors}
                    label="Roll No."
                    name="rollNo"
                    type="number"
                    icon={Text}
                  /> */}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   <div className="space-y-3">
                   <div className="grid gap-3">
                    <RadioInput
                     radioOptions={studentTypes}
                     register={register}
                     label="Student type"
                     name="studentType"
                     errors={errors}
                     />
                    {/* <TextInput 
                    register={register}
                    errors={errors}
                    label="Registration No."
                    name="regNo"
                    icon={Hash}
                  /> */}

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