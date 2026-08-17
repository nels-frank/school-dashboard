import { getServerUser } from '@/actions/auth'
import { UserRole } from '@/types/types'
import { redirect } from 'next/navigation';
import React, { ReactNode } from 'react'
import NotAuthorized from './not-authorized';
interface Props{
    children: ReactNode,
    allowedRoles:UserRole[]
}
export default async function RoleBaseWrapper({children, allowedRoles}:Props) {
    const user = await getServerUser();
    if (!user) {
        redirect("/login");
      }
    const userRole = user.role
    //Check
    if(!allowedRoles.includes(userRole)) {
        return <NotAuthorized />;
    }
  return (
    <div>
       {children} 
    </div>
  )
}
