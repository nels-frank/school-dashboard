import * as React from "react";
import { getServerUser } from "@/actions/auth";
import { WelcomeBanner } from "@/components/dashboard/welcome-message";
import { redirect } from "next/navigation";
import DashboardContent from "@/components/dashboard/sidebar/dashboard-content";


export default async function Dashboard() {
  const user = await getServerUser();
  if(!user){
    redirect("/login")
  }
  return (
    <div className="flex-1 space-y-4 p-4 bg-gradient-to-b from-slate-50 to-white min-h-screen">
      <WelcomeBanner userName={user?.name} userRole={user.role} userSchool={user.schoolName ?? ""} />
      <DashboardContent />
    </div>
  );
}
