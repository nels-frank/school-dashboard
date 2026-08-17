import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BriefChildren } from "@/types/types";

function calculateAge(dateString: string): number {
    //Parse the date string into a Date object
    const birthDate = new Date(dateString)
    //Get current date
    const currentDate = new Date();
    //Get the different in years
    let age = currentDate.getFullYear() - birthDate.getFullYear()
    //Get current month and birth month for more precise calculation
    const currentMonth = currentDate.getMonth()
    const birthMonth = birthDate.getMonth()
    //Adjust age if birthday hasn't occured this year
    if(
        birthMonth > currentMonth || (birthMonth === currentMonth && birthDate.getDate() > currentDate.getDate())
    ) {
        age--
    }
    return age
}

// interface ChildrenCardProps {
//   id: string;
//   name: string;
//   regNo: string;
//   class: string;
//   stream: string;
//   age: number;
//   imageUrl: string;
// }

export function ChildrenCard({ children }:{children: BriefChildren}) {
  return (
    <Card className="w-full max-w-sm overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Image
            src={children.imageUrl}
            alt={children.firstName}
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover"
          />

          <div>
            <CardTitle className="text-lg">{children.firstName}{" "}{children.lastName}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Reg No: {children.regNo}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
        <span className="font-medium">Class:</span>
        <span>{children.class.title}</span>
        </div>

       <div className="flex justify-between">
       <span className="font-medium">Stream:</span>
       <span>{children.stream.title}</span>
       </div>

        <div className="flex justify-between">
          <span className="font-medium">Age:</span>
          <span>{calculateAge(children.dob)} years</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/dashboard/parent/children/${children.id}`}>
            View Profile
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}