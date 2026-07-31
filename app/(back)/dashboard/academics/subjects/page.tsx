import { getServerSchool } from '@/actions/auth';
import { getBriefDepartments } from '@/actions/department';
import { getAllSubjects } from '@/actions/subjects';
import SubjectListing from '@/components/dashboard/academics/subject-listing';
import React from 'react'

export default async function page() {
  const school = await getServerSchool();
  const departments = (await getBriefDepartments(school?.id ?? ""))||[];
  const subjects = (await getAllSubjects(school?.id ?? ""))||[];
  return (
    <div> 
     <SubjectListing
     subjects={subjects} 
      departments={departments.map((item)=>{
      return{
        label: item.name,
        value: item.id
      }
     })} />
    </div>
  );
}