'use client';

import { Teacher } from "@/types/types";
import { TeacherInfoModal } from "../teacher-info-modal";



interface TeacherActionCellProps {
  teacher: Teacher;
  onEdit?: (teacher: Teacher) => void;
  onDelete?: (employeeId: string) => Promise<void>;
}

export function TacherActionCell({
  teacher,
  onEdit,
  onDelete,
}: TeacherActionCellProps) {
  const handleEdit = (teacher: Teacher) => {
    if (onEdit) {
      try {
        onEdit(teacher);
      } catch (error) {
        console.error("Failed to edit parent:", error);
      }
    }
  };

  const handleDelete = async (employeeId: string) => {
    if (onDelete) {
      try {
        await onDelete(employeeId);
      } catch (error) {
        console.error("Failed to delete parent:", error);
      }
    }
  };

  return (
    <TeacherInfoModal
      teacher={teacher}
      onEdit={onEdit ? handleEdit : undefined}
      onDelete={onDelete ? handleDelete : undefined}
    />
  );
}