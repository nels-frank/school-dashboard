"use client";
 
import Image from "next/image";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
 
import DateColumn from "@/components/DataTableColumns/DateColumn";
import ImageColumn from "@/components/DataTableColumns/ImageColumn";
import SortableColumn from "@/components/DataTableColumns/SortableColumn";
import { ColumnDef } from "@tanstack/react-table";
import ActionColumn from "@/components/DataTableColumns/ActionColumn";
import { Contact } from "@/types/types";
import { ContactCard } from "@/components/dashboard/modals/ContactCard";

export const columns: ColumnDef<Contact>[] = [
  {
   accessorKey: "user",
    header: "View",
    cell: ({ row }) => {
      const contact =row.original;
      return (
        <div className="">
          <h2 className="font-medium capitalize">
            {contact.fullName}
          </h2>
          <p className="text-xs text-muted-foreground">
            {contact.phone}
            </p>
        </div>
      );
    },
  },
  
  {
   accessorKey: "emil-phone",
    header: "View",
    cell: ({ row }) => {
      const contact =row.original;
      return (
        <div className="">
          <h2 className="font-medium">
            {contact.school}
            </h2>
          <p className="text-xs text-muted-foreground">
            {contact.email.toLowerCase()}
          </p>
        </div>
      );
    },
  },
  {
    accessorKey: "country",
    header: "Country"
  },
  {
   accessorKey: "view",
    header: "View",
    cell: ({ row }) => <ContactCard contact={row.original}/>,
  },
  {
   accessorKey: "createdAt",
    header: "Date Created",
    cell: ({ row }) => <DateColumn row={row} 
    accessorKey="createdAt" />,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const contact = row.original;
      return (
        <ActionColumn
          row={row}
          model="contact"
          editEndpoint={`#`}
          id={contact.id}
        />
      );
    },
  },
];