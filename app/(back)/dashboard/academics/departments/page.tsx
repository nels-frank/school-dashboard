import { getAllDepartments } from '@/actions/department';
import DepartmentListing from '@/components/dashboard/academics/department-listing';
import React from 'react'

export default async function page() {
    const departments = await getAllDepartments()||[] 
  return (
    <div> 
     <DepartmentListing departments={departments} />
    </div>
  );
}