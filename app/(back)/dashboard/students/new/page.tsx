import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, Users } from "lucide-react";
import SingleStudentForm from "@/components/dashboard/forms/students/student-form";
import BulkStudentForm from "@/components/dashboard/forms/students/bulk-student-form";
import InfoBanner from "@/components/info-banner";
import { getAllClasses } from "@/actions/classes";
import { getAllParents } from "@/actions/parents";
import { getStudentNextSequence } from "@/actions/students";
import { getServerSchool } from "@/actions/auth";

export default async function AdmissionTabs() {
  const school = await getServerSchool();
  const classes = (await getAllClasses(school?.id ?? "")) || [];
  const parents = (await getAllParents(school?.id ?? ""))||[];
  const nextSequence = (await getStudentNextSequence(school?.id ?? ""))||0
  console.log("nextSequence:", nextSequence);
  return (  
  <div className="w-full px-4 py-10 md:px-8 lg:px-16">
    <div className="max-w-4xl mx-auto">
      <Tabs defaultValue="single" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-12 h-16 p-2 shadow-xl">
          <TabsTrigger
            value="single" className="flex items-center justify-center space-x-2 py-3 data-[state=active]:bg-blue-600 [state=active]:text-white transition-all duration-300 ease-in-out"
          >
          <UserPlus className="w-5 h-5" />
          <span className="font-bold">Single Admission</span>
          </TabsTrigger>

          <TabsTrigger
            value="bulk" className="flex items-center justify-center space-x-2 py-3 data-[state=active]:bg-blue-600 data- [state=active]:text-white transition-all duration-300 ease-in-out"
          >
            <Users className="w-5 h-5" />
            <span className="font-bold">Bulk Admission</span>
          </TabsTrigger>
        </TabsList>

        <Card className="border-t-4 border-blue-600 shadow-lg">
          <CardContent className="p-6">
            
            <TabsContent value="single" className="mt-0">
               <InfoBanner message="Please Make sure you have already 
               Created the Parent, Class and Stream for this student"
                type="warning" />
              <SingleStudentForm nextSeq ={nextSequence} parents={parents} classes={classes} />
             </TabsContent>
             <TabsContent value="bulk" className="mt-0">
               <BulkStudentForm />
             </TabsContent>
             </CardContent>
             </Card>
        </Tabs>
    </div>
  </div>
  );
}