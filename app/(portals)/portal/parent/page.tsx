import { getServerUser } from '@/actions/auth';
import { getChildrenByParentId } from '@/actions/parents';
import { getProfileId } from '@/actions/users';
import { ChildrenList } from '@/components/portal/parents/ChildrenList';
import React from 'react'

export default async function page() {
  const user =  await getServerUser()
  if(!user){
    return
  }
  //get parent profile
  const profileId = await getProfileId(user?.id, user?.role);
  const children = (await getChildrenByParentId(profileId ?? "")) || [];
  return (
    <div className="p-8">
        {children.length>0?(
          <ChildrenList children={children} />
        ):(
          <div className="">
            Your Child is not registered
            <p>Please contact the School Admin</p>
            <p>{user?.id}</p>
          </div>
        )}
    </div>
  );
}
