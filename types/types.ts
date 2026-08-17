export type Contact = {
  id: string;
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
  createdAt: string;
  updatedAt: string;
};

export type ClassCreateProps = {
  title: string;
  schoolId: string;
};
export type DepartmentCreateProps = {
  name: string;
  schoolId: string;
};

export type SubjectCreateProps = {
name: string;
code: string;   
shortName: string; 
category: string;  
type : string;
departmentName:string;
departmentId:string;
schoolId: string;
};

export type StreamCreateProps = {
  title: string;
  classId: string;
  schoolId: string;
};

export type Class = {
  id: string;
  title: string;
  slug: string;
  streams: StreamWithCount[];
  _count: {
    students: number;
  };
  createdAt: string;
  updatedAt: string;
};

export type Department = {
  id: string;
  name: string;
  slug: string;
  hodId?: string;
  hodName?: string;
  hodStartDate?: string;
  budget?: number;
  budgetYear?: string;
  //teachers: Teacher[];
  //subjects: Subject [];
  createdAt: string;
  updatedAt: string;
};

export type DepartmentBrief = {
  id: string;
  name: string;
};

export type ClassBrief = {
  id: string;
  title: string;
};

export type SubjectBrief = {
  id: string;
  name: string;
};

export type StreamWithCount = {
  id: string;
  title: string;
  slug: string;
  classId: string;
  _count: {
    students: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export type Stream = {
  id: string;
  title: string;
  slug: string;
  classId: string;
  class: Class;
  createdAt: Date;
  updatedAt: Date;
};

export type Parent = {
  id: string;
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
  createdAt: string;
  updatedAt: string;
};

export type Student = {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  parentId: string;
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
  createdAt: string;
  updatedAt: string;

   class: {
    id: string;
    title: string;
  };

  stream: {
    id: string;
    title: string;
  };

  parent: {
    title: string;
    firstName: string;
    lastName: string;
  };
};

export type SubjectCategory =
  | "CORE"
  | "ELECTIVE"
  | "ADDITIONAL"
  | "VACATIONAL"
  | "LANGUAGE"
  | "EXTRA_CURRICULAR";

export type SubjectType =
  | "THEORY"
  | "PRACTICAL"
  | "BOTH";

export interface Subject {
  id: string;
  createdAt: string;
  updatedAt: string;

  // Basic Information
  name: string;
  slug: string;
  code: string;
  shortName?: string

  // Academic Details
  category: SubjectCategory;
  type: SubjectType;
  passingMarks?: number;
  totalMarks?: number;
  departmentId: string;
  departmentName: string;
  department: Department;
 
  // Additional Settings
  isActive: boolean;
  isOptional: boolean;
  hasTheory: boolean;
  hasPractical: boolean;
  labRequired: boolean;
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
  schoolId: string;
  schoolName: string;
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
  schoolId: string;
  schoolName: string;
};

export type TeacherCreateProps = {
  id: string;
  title: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsappNo: string;
  NIN: string;
  gender: string;
  nationality: string;
  dateOfBirth: string;
  //state: string;
  contactMethod: string;
  password: string;
  dateOfJoining: string;
  designation: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  mainSubject: string;
  mainSubjectId: string;
  subjects: string[];
  classIds: string[];
  classes: string[];
  experience: number;
  address: string;
  imageUrl: string;
  schoolId: string;
};

export type Teacher = {
  title: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsappNo: string;
  NIN: string;
  gender: string;
  nationality: string;
  dateOfBirth: string;
  //state: string;
  contactMethod: string;
  password: string;
  dateOfJoining: string;
  designation: string;
  departmentName: string;
  qualification: string;
  mainSubject: string;
  mainSubjectId: string;
  subjects: string[];
  classIds: string[];
  classes: string[];
  experience: number;
  address: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
};

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
  image?: string | null;
  phone?: string | null;
  schoolId?: string | null;
  schoolName?: string | null;
}
export type School = {
    id: string;
    name: string;
    logo: string | null;
    slug: string;
}
export type UserCreateProps = {
  email:       string;
  password:    string;
  role:        UserRole;
  name:        string;
  phone?:       string;
  image?:      string;
  schoolId?:   string;
  schoolName?: string;
};

export interface BriefChildren {
  id: string;
  firstName: string;
  lastName: string;
  regNo: string;

  class: {
  id: string;
  title: string;
  };
  stream: {
    id: string;
    title: string;
  };
  
  dob: string;
  imageUrl: string;
}

export type UserRole = 
| "SUPER_ADMIN" 
| "ADMIN" 
| "TEACHER" 
| "STUDENT" 
| "PARENT" 
| "SECRETARY";