'use client';

import { Student } from "@/types/types";
import { StudentInfoModal } from "../student-info-modal";

interface StudentActionCellProps {
  student: Student;
  onEdit?: (student: Student) => void;
  onDelete?: (regNo: string) => Promise<void>;
}

export function StudentActionCell({
  student,
  onEdit,
  onDelete,
}: StudentActionCellProps) {
  const handleEdit = (student: Student) => {
    if (onEdit) {
      try {
        onEdit(student);
      } catch (error) {
        console.error("Failed to edit student:", error);
      }
    }
  };

  const handleDelete = async (regNo: string) => {
    if (onDelete) {
      try {
        await onDelete(regNo);
      } catch (error) {
        console.error("Failed to delete student:", error);
      }
    }
  };

  return (
    <StudentInfoModal
      student={student}
      onEdit={onEdit ? handleEdit : undefined}
      onDelete={onDelete ? handleDelete : undefined}
    />
  );
}