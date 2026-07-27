import { User } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface WelcomeBannerProps {
  userName: string
  userSchool: string
  userRole: string
}

export function WelcomeBanner({ userName, userSchool, userRole }: WelcomeBannerProps) {
  return (
    <Card className="bg-gradient-to-r from-blue-500 to-blue-600 border-none shadow-lg rounded-md">
      <CardContent>
        <div className="flex items-center space-x-4">
          <div className="bg-white p-2 rounded-full">
            <User className="h-6 w-6 text-blue-500" />
          </div>
          <div>
        <h2 className="text-2xl font-bold text-white">Welcome back, {userName}!</h2>
            <p className="font-bold text-white">
              {userRole} at {userSchool}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}