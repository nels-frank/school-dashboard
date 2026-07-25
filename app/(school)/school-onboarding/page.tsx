import { getServerUser } from "@/actions/auth";
import SchoolOnboardingForm from "@/components/dashboard/forms/school/school-onboarding-form";
import { Card, CardContent } from "@/components/ui/card";
import { redirect } from "next/navigation";
import React from "react";

export default async function Page() {
  const user =  await getServerUser()
  const role = user?.role
  if(!user || role !=="SUPER_ADMIN"){
    redirect("/login")
  }
  return (
    <div className="w-full px-4 py-10 md:px-8 lg:px-16">
      <div className="max-w-2xl mx-auto">
        <Card className="border-t-4 border-blue-600 shadow-lg">
          <CardContent className="p-4 md:p-6">
            <SchoolOnboardingForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}