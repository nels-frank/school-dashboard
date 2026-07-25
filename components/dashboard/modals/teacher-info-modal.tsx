'use client';

import React, { useState } from 'react';
import { X, Mail, Phone, Briefcase, MapPin, Calendar, Home, Globe, User, FileText, MessageSquare, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Teacher } from '@/types/types';
import { Badge } from '@/components/ui/badge';


interface TeacherCardProps {
  teacher: Teacher;
  onEdit?: (teacher: Teacher) => void;
  onDelete?: (employeeId: string) => void;
}

export function TeacherInfoModal({ teacher, onEdit, onDelete }: TeacherCardProps) {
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
    { icon: FileText, label: 'Employee Id', value: teacher.employeeId },
    { icon: FileText, label: 'NIN', value: teacher.NIN },
    { icon: User, label: 'Gender', value: teacher.gender },
    { icon: Calendar, label: 'Date of Birth', value: new Date(teacher.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
    { icon: Phone, label: 'Phone', value: teacher.phone },
    { icon: MessageSquare, label: 'WhatsApp', value: teacher.whatsappNo },
    { icon: Globe, label: 'Nationality', value: teacher.nationality },
    { icon: MapPin, label: 'Years of Experience', value: teacher.experience },
    { icon: Mail, label: 'Email', value: teacher.email, isLink: true },
    { icon: Briefcase, label: 'Contact Method', value: teacher.contactMethod },
    { icon: Briefcase, label: 'Main Subject', value: teacher.mainSubject },
    { icon: Home, label: 'Address', value: teacher.address },
    { icon: Briefcase, label: 'Department', value: teacher.departmentName },
    { icon: Briefcase, label: 'Designation', value: teacher.designation },
    { icon: Home, label: 'Date of Joining', value: teacher.dateOfJoining },
     { icon: Briefcase, label: 'Allocated Subjects', value: teacher.subjects.map((subject, index) => (
      <Badge key={index} variant="secondary">{subject} </Badge> )) },
    { icon: Home, label: 'Allocated Classes', value: teacher.classes.map((subject, index) => (
      <Badge key={index} variant="secondary">{subject} </Badge> )) },
      { icon: FileText, label: 'Status', value: "Active" },
    { icon: Calendar, label: 'Created', value: new Date(teacher.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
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
          {teacher.imageUrl ? (
            <Image
              src={teacher.imageUrl}
              alt={`${teacher.firstName} ${teacher.lastName}`}
              width={64}
              height={64}
              className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
            />
          ) : (
            <div
              className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${getAvatarColor(
                teacher.firstName + teacher.lastName
              )} text-white text-xl font-semibold`}
            >
              {getInitials(teacher.firstName, teacher.lastName)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground">{`${teacher.title} ${teacher.firstName} ${teacher.lastName}`}</h2>
            <p className="text-sm font-bold text-foreground">{teacher.qualification}</p>
            <p className="text-sm text-muted-foreground">Updated: {teacher.updatedAt}</p>
          </div>
  <div className="flex items-center gap-3 mr-30">
  {onEdit && (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        onEdit(teacher);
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
          onDelete(teacher.employeeId);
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
       <div className="grid grid-cols-5">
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