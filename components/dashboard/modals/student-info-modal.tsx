'use client';

import React, { useState } from 'react';
import { X, Mail, Phone, Briefcase, MapPin, Calendar, Home, Globe, User, FileText, MessageSquare, Edit, Trash2, Church } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Parent, Student } from "@/types/types";

interface StudentCardProps {
  student: Student;
  onEdit?: (student: Student) => void;
  onDelete?: (regNo: string) => void;
}

export function StudentInfoModal({ student, onEdit, onDelete }: StudentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-cyan-500',
      'bg-teal-500',
      'bg-violet-500',
      'bg-fuchsia-500',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const infoCards = [
    { icon: User, label: 'Full Name', value: `${student.firstName} ${student.lastName}` },
    { icon: User, label: 'Reg. No.', value: student.regNo },
    { icon: FileText, label: 'Parent/Guidian', value: `${student.parent.title} ${student.parent.firstName} ${student.parent.lastName}` },
    { icon: FileText, label: 'Class', value: student.stream.title },
    { icon: Briefcase, label: 'Role No.', value: student.rollNo },
    { icon: User, label: 'Gender', value: student.gender },
    { icon: Calendar, label: 'Date of Birth', value: new Date(student.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
    { icon: Phone, label: 'Phone', value: student.phone },
    { icon: MessageSquare, label: 'Birth Certificate', value: student.BCN },
    { icon: Globe, label: 'Nationality', value: student.nationality },
    { icon: MapPin, label: 'State', value: student.state },
    { icon: Mail, label: 'Email', value: student.email, isLink: true },
    { icon: Church, label: 'Religion', value: student.religion },
    { icon: Calendar, label: 'Admittedn on.', value: student.admissionDate },
    { icon: Home, label: 'Address', value: student.address },
    { icon: Calendar, label: 'Created', value: new Date(student.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
  ];
return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[700px] lg:max-w-[1000px]">
        {/* Header with Avatar and Close Button */}
           <div className="relative flex items-start gap-4 border-b border-border p-0.5">
          {student.imageUrl ? (
            <Image
              src={student.imageUrl}
              alt={`${student.firstName} ${student.lastName}`}
              width={64}
              height={64}
              className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
            />
          ) : (
            <div
              className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${getAvatarColor(
                student.firstName + student.lastName
              )} text-white text-xl font-semibold`}
            >
              {getInitials(student.firstName, student.lastName)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground">{`${student.firstName} ${student.lastName}`}</h2>
            <p className="text-sm font-bold text-foreground">{student.regNo}</p>
            <p className="text-sm text-muted-foreground">Updated: {student.updatedAt}</p>
          </div>
  <div className="flex items-center gap-3 mr-30">
  {onEdit && (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        onEdit(student);
        setIsOpen(false);
      }}
      className="cursor-pointer h-10 px-4 rounded-md flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-100 transition-colors"
    >
      <Edit className="h-4 w-4" />
      <span>Edit</span>
    </Button>
  )}

  {onDelete && (
    <Button
      type="button"
      onClick={() => {
        if (confirm("Are you sure you want to delete this parent record?")) {
          onDelete(student.regNo);
          setIsOpen(false);
        }
      }}
      className="cursor-pointer h-10 px-4 rounded-md flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white transition-colors"
    >
      <Trash2 className="h-4 w-4" />
      <span>Delete</span>
    </Button>
  )}
</div>
    </div>
        {/* Info Cards Grid - Responsive Layout */}
       <div className="grid grid-cols-4">
          {infoCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex flex-col items-center py-2">
                <Icon className="h-6 w-9 mb-2 text-primary" />
                <p className="text-xs font-medium text-muted-foreground mb-2">{item.label}</p>
                {item.isLink ? (
                  <a
                    href={item.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary hover:underline break-all text-center"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold text-foreground text-center break-words">{item.value}</p>
                )}
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}