'use client';

import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Globe, Users, Briefcase, Calendar, Building } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export type Contact = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  school: string;
  country: string;
  schoolPage: string;
  students: number;
  role: string;
  media?: string;
  message?: string;
  createdAt: string;
  updatedAt?: string;
};

interface ContactCardProps {
  contact: Contact;
}

export function ContactCard({ contact }: ContactCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-yellow-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-cyan-500',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const infoCards = [
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: Phone, label: 'Phone', value: contact.phone },
    { icon: Building, label: 'School', value: contact.school },
    { icon: MapPin, label: 'Country', value: contact.country },
    { icon: Globe, label: 'School Page', value: contact.schoolPage, isLink: true },
    { icon: Users, label: 'Students', value: contact.students.toString() },
    { icon: Briefcase, label: 'Role', value: contact.role },
    {
      icon: Calendar,
      label: 'Joined',
      value: new Date(contact.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }),
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          View
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[700px] lg:max-w-[900px]">
        {/* Header with Avatar and Close Button */}
        <div className="relative flex items-start gap-4 border-b border-border p-0.5">
          <div
            className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full ${getAvatarColor(
              contact.fullName
            )} text-white text-xl font-semibold`}
          >
            {getInitials(contact.fullName)}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground">{contact.fullName}</h2>
            <p className="text-sm text-muted-foreground">{contact.role}</p>
          </div>
        </div>

        {/* Info Cards Grid - 2x4 Layout */}
        <div className="grid grid-cols-4 gap-0 p-0.5">
          {infoCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex flex-col items-center py-4">
                <Icon className="h-8 w-8 mb-3 text-primary" />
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
