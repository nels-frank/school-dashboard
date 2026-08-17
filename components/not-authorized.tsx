import Link from "next/link";
import { AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotAuthorized() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md bg-gray-300">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>

          <CardTitle className="text-2xl font-bold text-destructive">
            Not Authorized
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-center text-black font-bold">
           <p> Sorry! </p>
           <p> You don't have permission to access this page. </p>
           <p> Please contact your administrator if you believe this is an error</p>
        </p>
        </CardContent>

        <CardFooter className="flex justify-center">
          <Button asChild>
            <Link href="/login">
              Return to Dashboard
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}