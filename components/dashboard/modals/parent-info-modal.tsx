'use client';

import React, { useState } from 'react';
import { X, Mail, Phone, Briefcase, MapPin, Calendar, Home, Globe, User, FileText, MessageSquare, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Parent } from "@/types/types";

interface ParentCardProps {
  parent: Parent;
  onEdit?: (parent: Parent) => void;
  onDelete?: (parentId: string) => void;
}

export function ParentInfoModal({ parent, onEdit, onDelete }: ParentCardProps) {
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
    { icon: User, label: 'Full Name', value: `${parent.firstName} ${parent.lastName}` },
    { icon: User, label: 'Title', value: parent.title },
    { icon: FileText, label: 'Relationship', value: parent.relationship },
    { icon: FileText, label: 'NIN/Passport', value: parent.NIN },
    { icon: User, label: 'Gender', value: parent.gender },
    { icon: Calendar, label: 'Date of Birth', value: new Date(parent.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
    { icon: Phone, label: 'Phone', value: parent.phone },
    { icon: MessageSquare, label: 'WhatsApp', value: parent.whatsapNo },
    { icon: Globe, label: 'Nationality', value: parent.nationality },
    { icon: MapPin, label: 'State', value: parent.state },
    { icon: Mail, label: 'Email', value: parent.email, isLink: true },
    { icon: Briefcase, label: 'Contact Method', value: parent.contactMethod },
    { icon: Briefcase, label: 'Occupation', value: parent.occupation },
    { icon: Home, label: 'Address', value: parent.address },
    { icon: Calendar, label: 'Created', value: new Date(parent.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) },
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
          {parent.imageUrl ? (
            <Image
              src={parent.imageUrl}
              alt={`${parent.firstName} ${parent.lastName}`}
              width={64}
              height={64}
              className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
            />
          ) : (
            <div
              className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${getAvatarColor(
                parent.firstName + parent.lastName
              )} text-white text-xl font-semibold`}
            >
              {getInitials(parent.firstName, parent.lastName)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground">{`${parent.title} ${parent.firstName} ${parent.lastName}`}</h2>
            <p className="text-sm font-bold text-foreground">{parent.relationship}</p>
            <p className="text-sm text-muted-foreground">Updated: {parent.updatedAt}</p>
          </div>
  <div className="flex items-center gap-3 mr-30">
  {onEdit && (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        onEdit(parent);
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
          onDelete(parent.id);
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