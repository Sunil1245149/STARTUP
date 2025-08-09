import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Phone, Search } from "lucide-react"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { toolCategories } from "@/lib/tools"
import Link from "next/link"

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-4"
  >
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.38 1.25 4.85L2 22l5.25-1.38c1.47.79 3.1 1.25 4.85 1.25 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"></path>
    <path d="M16.41 14.06c-.14-.28-.52-.45-.78-.52-.25-.07-1.52-.75-1.75-.83s-.39-.14-.52.14c-.14.25-.66.83-.83.99-.14.14-.28.17-.52.07s-1.04-.39-1.99-1.22c-.75-.66-1.25-1.47-1.38-1.72s-.03-.39.07-.52c.1-.14.25-.35.35-.52s.17-.28.25-.45c.07-.17.04-.31-.03-.45s-.52-1.25-.72-1.72c-.17-.45-.35-.39-.52-.39s-.35-.03-.52-.03-.39-.03-.63.28c-.25.28-.99.99-.99 2.41s1.02 2.79 1.15 2.99c.14.17 1.99 3.03 4.82 4.25s1.91.83 2.56.78c.75-.07 2.22-1.04 2.53-1.99.28-.96.28-1.78.2-1.96-.07-.25-.28-.39-.45-.52z"></path>
  </svg>
);


export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {toolCategories.map((category) => (
              <SidebarGroup key={category.name}>
                <SidebarGroupLabel className="flex items-center gap-2">
                  <category.icon className="size-4" />
                  {category.name}
                </SidebarGroupLabel>
                {category.tools.length > 0 ? (
                  category.tools.map((tool) => (
                    <SidebarMenuItem key={tool.name}>
                      <SidebarMenuButton asChild tooltip={tool.name}>
                        <Link href={tool.path}>
                          <tool.icon />
                          <span>{tool.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))
                ) : (
                  <p className="px-2 text-xs text-muted-foreground">Coming Soon</p>
                )}
              </SidebarGroup>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <p className="text-xs text-muted-foreground p-2 text-center group-data-[collapsible=icon]:hidden">
            Created by Sunil Sakhare
          </p>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tools..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
          </div>
          <div className="flex-1 flex justify-center">
             <Logo />
          </div>
          <div className="flex items-center gap-2">
             <Button asChild variant="outline" size="sm">
                <a href="https://wa.me/8459633485" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span className="hidden sm:inline-flex">WhatsApp</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href="tel:8459633485">
                  <Phone />
                  <span className="hidden sm:inline-flex">Contact Us</span>
                </a>
              </Button>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
