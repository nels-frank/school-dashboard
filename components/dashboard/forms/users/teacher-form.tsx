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
import FormSelectInput, { SelectOption } from "@/components/FormInputs/FormSelectInput";
import { countries } from "@/countries";
import PhoneInput from "@/components/FormInputs/PhoneInput";
import { FaWhatsapp } from "react-icons/fa";
import { createParent } from "@/actions/parents";
import { TeacherCreateProps } from "@/types/types";
import { createTeacher } from "@/actions/teachers";
import { generateRollNumber } from "@/lib/generateRollNo";
import useSchoolStore from "@/store/school";

const removeLeadingZero = (phoneNumber:string) => {
  const numberStr=phoneNumber.toString();
  if (numberStr.startsWith('0')) {
    return numberStr.substring(1);
  }
  return numberStr;
};
 
type TeacherFormProps = {
  editingId?: string | undefined;
  initialData?: any | undefined | null;
  classes: DataOptions[]
  departments: DataOptions[]
  subjects: DataOptions[]
};

export type DataOptions={
  label:string,
  value:string
}
export default function TeacherForm({
  editingId,
  initialData,
  classes,
  departments,
  subjects,
}: TeacherFormProps) {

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

const [selectedDepartment, setSelectedDepartment] =
useState<any>(null);

const [selectedClasses, setselectedClasses] =
useState<any>(null);

const [selectedSubject, setSelectedSubject] =
useState<any>(null);

const [selectedMainSubject, setSelectedMainSubject] =
useState<any>(null);

const qualifications = [
  {
    label:"PHD",
    value:"PHD",
  },
    {
    label:"M.Sc.",
    value:"MSC",
  },
  {
    label:"Bachelors",
    value:"bachelors",
  },
  {
    label:"Diploma",
    value:"diploma",
  },
  {
    label:"NCE",
    value:"NCE",
  },
  {
    label:"SSCE",
    value:"SSCE",
  },
];
const [selectedQualification, setSelectedQualification] =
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
  } = useForm<TeacherCreateProps>({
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
 
  const {school} = useSchoolStore();
  async function onSubmit(data: TeacherCreateProps) {
    data.schoolId = school?.id ?? "";
    try {
      setLoading(true);
      data.employeeId = generateRollNumber();
      data.imageUrl = imageUrl;
      //console.log(phoneCode);
      data.phone = removeLeadingZero(data.phone);
      data.whatsappNo = removeLeadingZero(data.whatsappNo);
      data.phone = `${phoneCode}${data.phone}`;
      data.whatsappNo=`${phoneCode}${data.whatsappNo}`;
      data.nationality = selectedCountry.label;
      data.title = selectedTitle.value;
      data.gender = selectedGender.value;
      data.contactMethod = selectedMethod.value;
      data.departmentId = selectedDepartment.value;
      data.departmentName = selectedDepartment.label;
      data.qualification = selectedQualification.label;
      data.mainSubjectId = selectedMainSubject.value;
      data.mainSubject = selectedMainSubject.label;
      data.experience = Number(data.experience);
      data.subjects = selectedSubject.map((item: any) =>
      item.label);
      data.classIds = selectedClasses.map((item: any) => item.value);
      data.classes = selectedClasses.map((item: any) => item.label);
      // data.subjects = Array.isArray(selectedSubject) 
      //   ? selectedSubject.map((s: any) => s.label).join(', ') 
      //   : selectedSubject?.lable;
      // data.classIds = Array.isArray(selectedClasses) 
      //   ? selectedClasses.map((c: any) => c.value).join(', ')
      //   : selectedClasses?.value;
      // data.classes = Array.isArray(selectedClasses) 
      //   ? selectedClasses.map((c: any) => c.label).join(', ')  
      //   : selectedClasses?.lable;
      //console.log(data);
        //console.log("[v0] Form data:", data);
      if (editingId) {
       // await updateCategoryById(editingId, data);
        //setLoading(false);
        //toast.success("Updated Successfully!");
        //reset();
        //router.push("/dashboard/categories");
        //setImageUrl("/placeholder.svg");
      } else {
        const res = await createTeacher(data);
        setLoading(false);
        toast.success("Teacher Successfully Created!")
         reset();
        // //setImageUrl("/images/student.png");
         router.push("/dashboard/users/teachers");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  return (
    <form className="" onSubmit={handleSubmit(onSubmit)}>
      <FormHeader
        href="/teachers"
        parent="users"
        title="Teacher"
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
                    name="whatsappNo"
                    tooltipText="Select Code and add your Whatsapp number"
                    placeholder="Whatsapp No"
                    setPhoneCode={setPhoneCode}
                    icon={FaWhatsapp}
                    />
                    </div>  

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <FormSelectInput
                    label="Nationality"
                    options={countries}
                    option={selectedCountry}
                    setOption={setSelectedCountry}
                    />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="National ID/Passport No"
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
                    name="dateOfBirth"
                    type="date"
                    icon={Calendar}
                  />
                  <FormSelectInput
                    label="Preferred Contact Method"
                    options={contactMethods}
                    option={selectedMethod}
                    setOption={setSelectedMethod}
                    />
                    <PasswordInput
                    register={register}
                    errors={errors}
                    label="Teacher Password"
                    name="password"
                    type="password"
                    toolTipText="Password will be used by the Parent 
                    on the Portal"
                    icon={Lock}
                  /> 
                </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">     
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Date of Joining"
                    name="dateOfJoining"
                    type="date"
                    icon={Calendar}
                  />
                  <TextInput
                    register={register}
                    errors={errors}
                    label="Designation"
                    name="designation"
                    placeholder="eg Head of Department"
                    icon={Text}
                  />
                  <FormSelectInput
                    label="Department"
                    options={departments}
                    option={selectedDepartment}
                    setOption={setSelectedDepartment}
                    href="/dashboard/academics/departments/new"
                    tooltipText="Create New Department"
                    />                             
                  </div>

                   <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">     
                   <FormSelectInput
                    label="Qualification"
                    options={qualifications}
                    option={selectedQualification}
                    setOption={setSelectedQualification}
                    />
                    <TextInput
                    register={register}
                    errors={errors}
                    label="Years of Experience"
                    name="experience"
                    type="number"
                    placeholder="eg. 5"
                    icon={Lock}
                  />   
                  
                  <FormSelectInput
                    label="Main Subject"
                    options={subjects}
                    option={selectedMainSubject}
                    setOption={setSelectedMainSubject}
                    href="/dashboard/academics/subjects/new"
                    tooltipText="Add New Subject"
                    />   
                </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-3">
                  <div className="grid gap-3">
                
                {/* Multi select */}
                <FormSelectInput
                options={subjects}
                option={selectedSubject}
                setOption={setSelectedSubject}
                placeholder="Select Subjects..."
                label="Subjects"
                isMultiple={true}
                isRequired={true}
               // error={errors.multiple}
              />
                    </div>

                   <div className="space-y-3">
                    {/* Multi select */}
                    <FormSelectInput
                    label="Select Classes"
                    options={classes}
                    option={selectedClasses}
                    setOption={setselectedClasses}
                    placeholder="Select Classes..."
                    isMultiple={true}
                    isRequired={true}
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
                      title="Teacher Profile Image"
                      imageUrl={imageUrl}
                      setImageUrl={setImageUrl}
                      endpoint="teacherProfileImage"
                      className="object-contain"
                    />
                 </div>
                </div>    
              </div>
            </div>
          </div>
      <FormFooter
        href="/teachers"
        editingId={editingId}
        loading={loading}
        title="Teacher"
        parent="users"
      />
    </form>
  );
}
