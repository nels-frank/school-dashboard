import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
export function DashboardPreview() {
  return (
    <div className="bg-white py-24 sm:py-32">
        <div className="max-w-6xl mx-auto">
    <Card className="w-full">
      <CardContent className="py-4">
        <Image src="/images/image1.jpg" 
        alt="Dashboard Preview" 
        width={4800} 
        height={3315} 
        className="w-full" rounded-lg />
      </CardContent>
      
    </Card>
       </div>
    </div>
  )
}
