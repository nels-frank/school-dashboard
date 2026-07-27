import SchoolAdminForm from "@/components/dashboard/forms/school/school-admin-form";
import { Card, CardContent } from "@/components/ui/card";
import { notFound } from "next/navigation";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ schoolId: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const schoolId = (await params).schoolId;
  const name = (await searchParams).name;
  if (!schoolId || !name) {
    return notFound()
  }
  return (
    <div className="max-w-2xl mx-auto py-12">
        <Card className="border-t-4 border-blue-600 shadow-lg">
          <CardContent className="p-4 md:p-6">
            <SchoolAdminForm schoolId={schoolId} schoolName={name as string} />
          </CardContent>
        </Card>
      </div>
  )
}