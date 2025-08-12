import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ApiStatus } from "@/components/ApiStatus";

interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  showApiStatus?: boolean;
}

export function DashboardLayout({ 
  children, 
  breadcrumbs, 
  title,
  showApiStatus = false 
}: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          
          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      {item.active ? (
                        <BreadcrumbPage>{item.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink href={item.href || "#"}>
                          {item.label}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          )}

          {/* Title */}
          {title && !breadcrumbs && (
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">{title}</h1>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* API Status */}
          {showApiStatus && <ApiStatus />}
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="min-h-full bg-gradient-to-br from-background to-muted/20">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}