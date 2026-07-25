'use client';

import { Parent } from "@/types/types";
import { ParentInfoModal } from "../parent-info-modal";

interface ParentActionCellProps {
  parent: Parent;
  onEdit?: (parent: Parent) => void;
  onDelete?: (parentId: string) => Promise<void>;
}

export function ParentActionCell({
  parent,
  onEdit,
  onDelete,
}: ParentActionCellProps) {
  const handleEdit = (parent: Parent) => {
    if (onEdit) {
      try {
        onEdit(parent);
      } catch (error) {
        console.error("Failed to edit parent:", error);
      }
    }
  };

  const handleDelete = async (parentId: string) => {
    if (onDelete) {
      try {
        await onDelete(parentId);
      } catch (error) {
        console.error("Failed to delete parent:", error);
      }
    }
  };

  return (
    <ParentInfoModal
      parent={parent}
      onEdit={onEdit ? handleEdit : undefined}
      onDelete={onDelete ? handleDelete : undefined}
    />
  );
}