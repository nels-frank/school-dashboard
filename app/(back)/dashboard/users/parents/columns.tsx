"use client";
 
import Image from "next/image";
import DateColumn from "@/components/DataTableColumns/DateColumn";
import { ColumnDef } from "@tanstack/react-table";
import ActionColumn from "@/components/DataTableColumns/ActionColumn";
import { Parent } from "@/types/types";
import { ParentActionCell } from "@/components/dashboard/modals/DeleteAndEditAction/ParentActionCell";

export const columns: ColumnDef<Parent>[] = [
  {
   accessorKey: "user",
    header: "NAME",
    cell: ({ row }) => {
      const parent =row.original;
      return (
        <div className="flex items-center gap-1">
          <Image src={parent.imageUrl}alt={parent.firstName} width={512} 
          height={512} className="w-10 h-10 rounded-full" />
        <div className="">
          <h2 className="font-medium capitalize">
            {parent.firstName.toLowerCase()} {parent.lastName.toLowerCase()}
          </h2>
          <p className="text-xs text-muted-foreground">
            {parent.relationship}
            </p>
        </div>
        </div>
      );
    },
  },
  {
   accessorKey: "occupation",
    header: "OCCUPATION",
    cell: ({ row }) => {
      const parent =row.original;
      return (
          <div className="">
          <h2 className="font-medium">
            {parent.occupation}
            </h2>
          <p className="text-xs text-muted-foreground">
            {parent.phone}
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
    const parent = row.original;
    
    const handleEdit = (parentData: Parent) => {
      // Call your edit API or open an edit form
      console.log('Edit parent:', parentData);
      // Example: router.push(`/parents/${parentData.id}/edit`);
    };
    
    const handleDelete = async (parentId: string) => {
      // Call your delete API
      const response = await fetch(`/api/parents/${parentId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // Refresh the table or show success message
        console.log('Parent deleted successfully');
      }
    };
    
    return (
      <ParentActionCell
        parent={parent}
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
      const parent = row.original;
      return (
        <ActionColumn
          row={row}
          model="contact"
          editEndpoint={`#`}
          id={parent.id}
        />
      );
    },
  },
];