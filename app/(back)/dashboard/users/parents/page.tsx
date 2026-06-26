import { Card, CardContent } from "@/components/ui/card";
import ParentForm from "@/components/dashboard/forms/users/parent-form";

export default function AdmissionTabs() {
  return (
       <div className="w-full px-4 py-10 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <Card className="border-t-4 border-blue-600 shadow-lg">
              <CardContent className="p-6">
              <ParentForm />
             </CardContent>
        </Card>
      </div>
    </div>
  );
}