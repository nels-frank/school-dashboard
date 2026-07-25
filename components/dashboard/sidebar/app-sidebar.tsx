import React from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AudioWaveform,
  BarChart2,
  BookOpen,
  Bus,
  ChevronRight,
  Command,
  DollarSign,
  GalleryVerticalEnd,
  GraduationCap,
  Key,
  LayoutDashboard,
  Settings2,
  UserCog,
  Users,
} from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import Logo from '@/components/logo';
import UserMenu from './user-menu';
const data = {
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
};

export default function AppSidebar() {
  const sidebarLinks = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
    items: [
      {
        title: "Overview",
        url: "/dashboard",
      },
    ],
  },
  {
    title: "Student Management",
    url: "/dashboard/students",
    icon: Users,
    items: [
      {
        title: "Student Directory",
        url: "/dashboard/students",
      },
      {
        title: "Fees",
        url: "/dashboard/students/fees",
      },
      {
        title: "Student Ids",
        url: "/dashboard/students/ids",
      },
      {
        title: "Attendance",
        url: "/dashboard/students/attendance",
      },
    ],
  },
  {
    title: "Academics",
    url: "/dashboard/academics",
    icon: GraduationCap,
    items: [
      {
        title: "Classes and Streams",
        url: "/dashboard/academics/classes",
      },
       {
        title: "Subjects",
        url: "/dashboard/academics/subjects",
      },
      {
        title: "Departments",
        url: "/dashboard/academics/departments",
      },
      {
        title: "Timetable",
        url: "/dashboard/academics/timetable",
      },
      {
        title: "Examinations",
        url: "/academics/examinations",
      },
      {
        title: "Assignments",
        url: "/academcs/assignments",
      },
      {
        title: "Report Cards",
        url: "/academics/reports",
      },
    ],
  },
  {
    title: "Staff Management",
    url: "/staff",
    icon: UserCog,
    items: [
      {
        title: "Staff Directory",
        url: "/staff/directory",
      },
      {
        title: "Attendance",
        url: "/staff/attendance",
      },
      {
        title: "Leave Management",
        url: "/staff/leave",
      },
      {
        title: "Performance",
        url: "/staff/performance",
      },
    ],
  },
  {
    title: "Users",
    url: "/dashboard/users",
    icon: Users,
    items: [
      {
        title: "Parents",
        url: "/dashboard/users/parents",
      },
      {
        title: "Teachers",
        url: "/dashboard/users/teachers",
      },
      {
        title: "Secretary",
        url: "/dashboard/users/secretary",
      },
    ],
  },
  {
    title: "Finance",
    url: "/finance",
    icon: DollarSign,
    items: [
      {
        title: "Fee Management",
        url: "/finance/fee",
      },
      {
        title: "Payments",
        url: "/finance/payments",
      },
      {
        title: "Scholarships",
        url: "/finance/scholarships",
      },
      {
        title: "Reports",
        url: "/finance/report",
      },
    ],
  },
  {
    title: "Transport",
    url: "/transport",
    icon: Bus,
    items: [
      {
        title: "Routes",
        url: "/transport/routes",
      },
      {
        title: "Tracking",
        url: "/transport/tracking",
      },
      {
        title: "Drivers",
        url: "/transport/drivers",
      },
      {
        title: "Maintenance",
        url: "/transport/maintenance",
      },
    ],
  },
  {
    title: "Resources",
    url: "/resources",
    icon: BookOpen,
    items: [
      {
        title: "Library",
        url: "/resources/library",
      },
      {
        title: "Inventory",
        url: "/resources/inventory",
      },
      {
        title: "Facilities",
        url: "/resoures/facilities",
      },
      {
        title: "Assets",
        url: "/resources/assets",
      },
    ],
  },
  {
    title: "Reports & Analytics",
    url: "/reports",
    icon: BarChart2,
    items: [
      {
        title: "Academic Reports",
        url: "/reports/academic",
      },
      {
        title: "Financial Reports",
        url: "/reports/financial",
      },
      {
        title: "Custom Reports",
        url: "/reports/custom",
      },
      {
        title: "Analytics Dashboard",
        url: "/reports/analytics",
      },
    ],
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings2,
    items: [
      {
        title: "School Profile",
        url: "/settings/profile",
      },
      {
        title: "User Management",
        url: " /settings/users",
      },
      {
        title: "System Settings",
        url: "settings/systems",
      },
      {
        title: "Backup & Security",
        url: "/settings/security",
      },
    ],
  },
    {
    title: "Admin Only",
    url: "/dashboard/admin",
    icon: Key,
    items: [
      {
        title: "Contacts",
        url: "/dashboard/admin/contacts",
      },
    ],
  },
];
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="shrink-0 border-b overflow-hidden bg-sidebar">
        <div className="flex items-center h-16">
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
               <div className="inline-flex items-center justify-center">
               <Logo />
               </div>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={2}>
              School Project
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </SidebarHeader>
      <SidebarContent className="overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <SidebarGroup>
              <SidebarMenu>
                {sidebarLinks.map((item) => (
                  <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={item.isActive}
                  className="group/collapsible"
                  >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={item.title}>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items?.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <a href={subItem.url}>
                                <span>{subItem.title}</span>
                              </a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          </div>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <UserMenu /> 
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
  );
}

