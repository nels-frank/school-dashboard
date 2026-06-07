import React, { ReactNode } from 'react'
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/dashboard/sidebar/app-sidebar";
import SidebarHeader from "@/components/dashboard/sidebar/sidebar-header";
import Logo from '@/components/logo';
export default function DashboardLayout({children}: {
    children: ReactNode }) {
      return <div>
          <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                  {/* Sidebar Header */}
                  <SidebarHeader />
                  {children}
                </SidebarInset>
              </SidebarProvider>
          </div>;
}