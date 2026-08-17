import RoleBaseWrapper from '@/components/RoleBaseWrapper'
import React, { ReactNode } from 'react'

export default function RoleLayout({children}:{children:ReactNode}) {
  return (
   <RoleBaseWrapper allowedRoles={["STUDENT"]}>
           {children}
       </RoleBaseWrapper>
  );
}
