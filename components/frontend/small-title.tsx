import React from 'react'
import { Badge } from "@/components/ui/badge";
export default function SmallTitle({title}:{title:String}) {
  return (
<Badge
    variant="secondary"
    className="h-10 items-center gap-2 pl-4 pr-6 text-xl font-bold"
  >
    <span className="text-primary">✨ </span>
    {title}
  </Badge>  

);
}