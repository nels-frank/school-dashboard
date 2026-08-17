import { getServerUser } from '@/actions/auth';
import PortalDashboardContent from '@/components/portal/PortalDashboardContent';
import { redirect } from 'next/navigation';
import React from 'react'

export default async function page() {
  const user = await getServerUser();
   if (!user) {
      redirect("/login");
    }
  return (
    <div>
      <PortalDashboardContent user={user} />
    </div>
  )
}


