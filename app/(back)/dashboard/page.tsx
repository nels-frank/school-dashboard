import * as React from "react";
import { getServerSchool, getServerUser } from "@/actions/auth";
import { WelcomeBanner } from "@/components/dashboard/welcome-message";
import { redirect } from "next/navigation";
import DashboardContent from "@/components/dashboard/sidebar/dashboard-content";
import { getAllAnalytics } from "@/actions/analytics";


export default async function Dashboard() {
  const school = await getServerSchool();
  const user = await getServerUser();
  const analytics = (await getAllAnalytics(school?.id ?? "")) || [];
  if(!user){
    redirect("/login")
  }
  return (
    <div className="flex-1 space-y-4 p-4 bg-gradient-to-b from-slate-50 to-white min-h-screen">
      <WelcomeBanner
        userName={user.name}
        userRole={user.role}
        userSchool={user.schoolName ?? ""}
      />
      <DashboardContent analytics = {analytics}/>
    </div>
  );
}
