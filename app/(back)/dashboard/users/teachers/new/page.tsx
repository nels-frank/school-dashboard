import { getServerSchool } from '@/actions/auth';
import { getBriefClasses } from '@/actions/classes';
import { getBriefDepartments } from '@/actions/department';
import { getBriefSubjects } from '@/actions/subjects';
import TeacherForm from '@/components/dashboard/forms/users/teacher-form';
import { Card, CardContent } from '@/components/ui/card';
import React from 'react'

export default async function page() {
  //classes
  const school = await getServerSchool();
  const classesData = (await getBriefClasses(school?.id ?? "")) || [];
  const subjectsData = (await getBriefSubjects(school?.id ?? "")) || [];
  const departmentsData = (await getBriefDepartments(school?.id ?? "")) || [];
  
  const classes =  classesData.map((item)=>{
  return {
    label:item.title,
    value:item.id
  }
})
  const subjects =  subjectsData.map((item)=>{
  return {
    label:item.name,
    value:item.id
  }
})
  const departments =  departmentsData.map((item)=>{
  return {
    label:item.name,
    value:item.id
  }
})
  return (
     <div className="w-full px-4 py-10 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <Card className="border-t-4 order-blue-600 shadow-lg">
              <CardContent className="p-6">
              <TeacherForm classes={classes} departments={departments} subjects={subjects}/>
             </CardContent>
        </Card>
      </div>
    </div>
  );
}