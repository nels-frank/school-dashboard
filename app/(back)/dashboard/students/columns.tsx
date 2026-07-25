"use client";
 
import Image from "next/image";
import DateColumn from "@/components/DataTableColumns/DateColumn";
import { ColumnDef } from "@tanstack/react-table";
import ActionColumn from "@/components/DataTableColumns/ActionColumn";
import { Parent, Student } from "@/types/types";
import { ParentActionCell } from "@/components/dashboard/modals/DeleteAndEditAction/ParentActionCell";
import { StudentActionCell } from "@/components/dashboard/modals/DeleteAndEditAction/StudentActionCell";
   
export const columns: ColumnDef<Student>[] = [
  {
   accessorKey: "user",
    header: "NAME",
    cell: ({ row }) => {
      const student =row.original;
      return (
        <div className="flex items-center gap-1">
          <Image src={student.imageUrl}alt={student.firstName} width={512} 
          height={512} className="w-10 h-10 rounded-full" />
        <div className="">
          <h2 className="font-medium capitalize">
            {student.firstName.toLowerCase()} {student.lastName.toLowerCase()}
          </h2>
          <p className="text-xs text-muted-foreground">
            {student.email}
            </p>
        </div>
        </div>
      );
    },
  },
  
  {
   accessorKey: "regNo",
    header: "REG. NO.",
    cell: ({ row }) => {
      const student =row.original;
      return (
          <div className="">
          <h2 className="font-medium">
            {student.regNo}
            </h2>
          <p className="text-xs text-muted-foreground">
            {student.phone}
          </p>
        </div>
      );
    },
  },
  {
   accessorKey: "class",
    header: "CLASS",
    cell: ({ row }) => {
      const student =row.original;
      return (
          <div className="">
          <h2 className="font-medium">
            {student.class.title}
            </h2>
          <p className="text-xs text-muted-foreground">
            {student.stream.title}
          </p>
        </div>
      );
    },
  },
  {
  accessorKey: "id",
  header: "VIEW",
  cell: ({ row }) => {
    const student = row.original;
    
    const handleEdit = (studentData: Student) => {
      // Call your edit API or open an edit form
      console.log('Edit student:', studentData);
      // Example: router.push(`/parents/${parentData.id}/edit`);
    };
    
    const handleDelete = async (studentId: string) => {
      // Call your delete API
      const response = await fetch(`/api/students/${studentId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // Refresh the table or show success message
        console.log('Parent deleted successfully');
      }
    };
    
    return (
      <StudentActionCell
        student={student}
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
      const student = row.original;
      return (
        <ActionColumn
          row={row}
          model="contact"
          editEndpoint={`#`}
          id={student.regNo}
        />
      );
    },
  },
];