import type { Metadata } from "next";
import { Rethink_Sans } from 'next/font/google'
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";

const geist = Rethink_Sans({
  subsets: ['latin'],
})
import "./globals.css";
import { ourFileRouter } from "./api/uploadthing/core";
import { Toaster } from "react-hot-toast";
import { TooltipProvider } from "@/components/ui/tooltip";


export const metadata: Metadata = {
  title: "Dashboard",
  description: "School Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <Toaster position="top-center" reverseOrder=
        {false} />
        <NextSSRPlugin routerConfig={extractRouterConfig
            (ourFileRouter)}/>

        <TooltipProvider>
          { children }
        </TooltipProvider>
      </body>
    </html>
  );
}
