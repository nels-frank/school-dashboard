"use client";
 
import Image from "next/image";
import DateColumn from "@/components/DataTableColumns/DateColumn";
import { ColumnDef } from "@tanstack/react-table";
import ActionColumn from "@/components/DataTableColumns/ActionColumn";
import { Parent, Teacher } from "@/types/types";
import { ParentActionCell } from "@/components/dashboard/modals/DeleteAndEditAction/ParentActionCell";
import { TacherActionCell } from "@/components/dashboard/modals/DeleteAndEditAction/TeacherActionCell";

export const columns: ColumnDef<Teacher>[] = [
  {
   accessorKey: "user",
    header: "NAME",
    cell: ({ row }) => {
      const teacher =row.original;
      return (
        <div className="flex items-center gap-1">
          <Image src={teacher.imageUrl}alt={teacher.firstName} width={512} 
          height={512} className="w-10 h-10 rounded-full" />
        <div className="">
          <h2 className="font-medium capitalize">
            {teacher.firstName.toLowerCase()} {teacher.lastName.toLowerCase()}
          </h2>
          <p className="text-xs text-muted-foreground">
            {teacher.qualification}
            </p>
        </div>
        </div>
      );
    },
  },
  {
   accessorKey: "contact",
    header: "CONTACT",
    cell: ({ row }) => {
      const teacher =row.original;
      return (
          <div className="">
          <h2 className="font-medium">
            {teacher.email}
            </h2>
          <p className="text-xs text-muted-foreground">
            {teacher.phone}
          </p>
        </div>
      );
    },
  },
  {
    accessorKey: "nationality",
    header: "COUNTRY"
  },
{
  accessorKey: "id",
  header: "VIEW",
  cell: ({ row }) => {
    const teacher = row.original;
    
    const handleEdit = (teacherData: Teacher) => {
      // Call your edit API or open an edit form
      console.log('Edit teacher:', teacherData);
      // Example: router.push(`/parents/${parentData.id}/edit`);
    };
    
    const handleDelete = async (employeeId: string) => {
      // Call your delete API
      const response = await fetch(`/api/teachers/${employeeId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // Refresh the table or show success message
        console.log('Teacher deleted successfully');
      }
    };
    
    return (
      <TacherActionCell
        teacher={teacher}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    );
  },
},
  {
   accessorKey: "createdAt",
    header: "DATE CREATED",
    cell: ({ row }) => <DateColumn row={row} 
    accessorKey="createdAt" />,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const teacher = row.original;
      return (
        <ActionColumn
          row={row}
          model="teacher"
          editEndpoint={`#`}
          id={teacher.employeeId}
        />
      );
    },
  },
];