"use client"

import * as React from "react"
import Image from "next/image"
import {
  Smartphone,
  Users,
  TestTube2,
  Store,
  Settings,
  CircleUserRound,
  LogOut,
  Search,
  CirclePlus,
  ArrowDownUp,
  Grid2x2,
  Grid3x3,
  Apple,
  User,
  SquarePen,
  ChevronDown,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Navigation items
const navigationItems = [
  {
    title: "Apps",
    icon: Smartphone,
    url: "/apps",
  },
  {
    title: "Members",
    icon: Users,
    url: "/members",
  },
  {
    title: "iOS Testers",
    icon: TestTube2,
    url: "/ios-testers",
  },
  {
    title: "App Store Connect",
    icon: Store,
    url: "/app-store-connect",
  },
  {
    title: "Settings",
    icon: Settings,
    url: "/settings",
  },
]

// Mock app data
const mockApps = [
  {
    id: 1,
    logo: "/Logo.png",
    name: "ShopHub",
    subtitle: "Modern E-Commerce St",
    tier: "Free",
    description:
      "A polished, conversion-focused product listing experience inspired by premium brands (think Nike / high-end Shopify themes). Built with TypeScript and a component-first design system to deliver a fast, accessible, and delightful shopping surface — mobile-first, responsive, and animation-rich.",
    iosBundle: "com.peanech.ios.xxxxxxx",
    androidBundle: "com.peanech.android.xxxxxxx",
    role: "You are an admin",
    members: 1,
    lastSaved: "2 days ago",
  },
  {
    id: 2,
    logo: "/Logo.png",
    name: "FitTrack Pro",
    subtitle: "Health & Fitness App",
    tier: "Premium",
    description:
      "Track your fitness journey with advanced analytics, personalized workout plans, and nutrition tracking. Seamlessly sync across all your devices.",
    iosBundle: "com.peanech.ios.fittrack",
    androidBundle: "com.peanech.android.fittrack",
    role: "You are an admin",
    members: 3,
    lastSaved: "5 hours ago",
  },
  {
    id: 3,
    logo: "/Logo.png",
    name: "TaskMaster",
    subtitle: "Project Management",
    tier: "Business",
    description:
      "Enterprise-grade project management solution with real-time collaboration, Gantt charts, and AI-powered task prioritization.",
    iosBundle: "com.peanech.ios.taskmaster",
    androidBundle: "com.peanech.android.taskmaster",
    role: "You are an admin",
    members: 12,
    lastSaved: "1 day ago",
  },
  {
    id: 4,
    logo: "/Logo.png",
    name: "MusicFlow",
    subtitle: "Music Streaming",
    tier: "Free",
    description:
      "Discover and stream millions of songs with personalized recommendations, curated playlists, and high-quality audio.",
    iosBundle: "com.peanech.ios.musicflow",
    androidBundle: "com.peanech.android.musicflow",
    role: "You are an admin",
    members: 2,
    lastSaved: "3 days ago",
  },
  {
    id: 5,
    logo: "/Logo.png",
    name: "WeatherWise",
    subtitle: "Weather Forecasting",
    tier: "Free",
    description:
      "Get accurate weather forecasts with detailed hourly and weekly predictions, radar maps, and severe weather alerts. Customizable widgets for your home screen.",
    iosBundle: "com.peanech.ios.weatherwise",
    androidBundle: "com.peanech.android.weatherwise",
    role: "You are an admin",
    members: 1,
    lastSaved: "1 week ago",
  },
  {
    id: 6,
    logo: "/Logo.png",
    name: "RecipeMaster",
    subtitle: "Cooking & Recipes",
    tier: "Premium",
    description:
      "Discover thousands of recipes with step-by-step instructions, ingredient lists, and nutritional information. Plan meals, create shopping lists, and cook like a pro.",
    iosBundle: "com.peanech.ios.recipemaster",
    androidBundle: "com.peanech.android.recipemaster",
    role: "You are an admin",
    members: 4,
    lastSaved: "6 hours ago",
  },
  {
    id: 7,
    logo: "/Logo.png",
    name: "BudgetBuddy",
    subtitle: "Personal Finance",
    tier: "Business",
    description:
      "Track expenses, manage budgets, and monitor financial goals with intuitive charts and reports. Sync across devices for seamless financial management.",
    iosBundle: "com.peanech.ios.budgetbuddy",
    androidBundle: "com.peanech.android.budgetbuddy",
    role: "You are an admin",
    members: 8,
    lastSaved: "2 days ago",
  },
  {
    id: 8,
    logo: "/Logo.png",
    name: "TravelMate",
    subtitle: "Travel Planning",
    tier: "Free",
    description:
      "Plan your trips with itinerary management, booking integrations, and offline maps. Get recommendations for attractions, restaurants, and accommodations.",
    iosBundle: "com.peanech.ios.travelmate",
    androidBundle: "com.peanech.android.travelmate",
    role: "You are an admin",
    members: 2,
    lastSaved: "4 days ago",
  },
]

export function MainDashboardLayout() {
  const [viewMode, setViewMode] = React.useState<"detailed" | "compact">("detailed")

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        {/* Sidebar - 1/4 width */}
        <Sidebar collapsible="icon" className="border-r bg-gray-950 text-white">
          {/* Sidebar Header - Sticky at top */}
          <SidebarHeader className="sticky top-0 z-10 border-b border-gray-800 bg-gray-950 p-4">
            <div className="flex items-center gap-3">
              <Image
                src="/Logo.png"
                alt="PeanechPhone Logo"
                width={32}
                height={32}
                className="rounded"
              />
              <span className="text-lg font-semibold text-white group-data-[collapsible=icon]:hidden">
                PeanechPhone
              </span>
            </div>
          </SidebarHeader>

          {/* Sidebar Content - Scrollable */}
          <SidebarContent className="bg-gray-950">
            <SidebarGroup className="bg-gray-950">
              <SidebarGroupContent className="bg-gray-950">
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild className="text-white hover:bg-gray-700 hover:text-white data-[active=true]:bg-gray-700">
                        <a href={item.url} className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          {/* Sidebar Footer - Sticky at bottom */}
          <SidebarFooter className="sticky bottom-0 z-10 border-t border-gray-800 bg-gray-950 p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 px-2 text-white hover:bg-gray-800"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-1 flex-col items-start text-sm">
                    <span className="font-medium text-white">shadcn</span>
                    <span className="text-xs text-gray-400">
                      m@example
                    </span>
                  </div>
                  <ChevronDown className="h-4 w-4 text-white" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="cursor-pointer">
                  <CircleUserRound className="mr-2 h-4 w-4" />
                  <span>My Account</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>

          {/* Sidebar Trigger - Positioned at right edge of sidebar */}
          <SidebarTrigger className="absolute -right-4 top-4 z-20" />
        </Sidebar>

        {/* Main Content - 3/4 width */}
        <div className="flex flex-1 flex-col overflow-hidden">

          {/* Top Action Bar - Full grid row */}
          <div className="border-b p-4">
            <div className="grid grid-cols-4 gap-4">
              {/* Left side - Search and Filters (3/4) */}
              <div className="col-span-3 flex items-center gap-2">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search apps"
                    className="pl-9"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <CirclePlus className="mr-2 h-4 w-4" />
                  Tags
                </Button>
                <Button variant="outline" size="sm">
                  <CirclePlus className="mr-2 h-4 w-4" />
                  License Type
                </Button>
                <Button variant="outline" size="sm">
                  <CirclePlus className="mr-2 h-4 w-4" />
                  Plan Status
                </Button>
                <Button variant="outline" size="sm">
                  <CirclePlus className="mr-2 h-4 w-4" />
                  My Access
                </Button>
              </div>

              {/* Right side - View Controls (1/4) */}
              <div className="col-span-1 flex items-center justify-end gap-2">
                <Button variant="ghost" size="icon" title="Sort by">
                  <ArrowDownUp className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "detailed" ? "default" : "ghost"}
                  size="icon"
                  title="Detailed view"
                  onClick={() => setViewMode("detailed")}
                >
                  <Grid2x2 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "compact" ? "default" : "ghost"}
                  size="icon"
                  title="Compact view"
                  onClick={() => setViewMode("compact")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Separator orientation="horizontal" />

          {/* App Cards Grid - 4 columns per row */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {mockApps.map((app) => (
                <Card key={app.id} className="flex flex-col overflow-hidden rounded-lg border">
                  <CardHeader className="space-y-2 pb-4">
                    <div className="flex items-start gap-3">
                      <Image
                        src={app.logo}
                        alt={`${app.name} Logo`}
                        width={48}
                        height={48}
                        className="rounded"
                      />
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold leading-none">{app.name}</h3>
                        <div className="flex flex-col">
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {app.subtitle}
                          </p>
                          <Badge variant="secondary" className="mt-1 w-fit text-xs">
                            {app.tier}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-3 pb-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {app.description}
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Apple className="h-4 w-4 shrink-0" />
                        <span className="truncate">{app.iosBundle}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <svg
                          className="h-4 w-4 shrink-0"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M17.6,9.48l1.84-3.18c0.16-0.31,0.04-0.69-0.26-0.85c-0.29-0.15-0.65-0.06-0.83,0.22l-1.88,3.24 c-2.86-1.21-6.08-1.21-8.94,0L5.65,5.67c-0.19-0.29-0.58-0.38-0.87-0.2C4.5,5.65,4.41,6.01,4.56,6.3L6.4,9.48 C3.3,11.25,1.28,14.44,1,18h22C22.72,14.44,20.7,11.25,17.6,9.48z M7,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25S8.25,13.31,8.25,14C8.25,14.69,7.69,15.25,7,15.25z M17,15.25c-0.69,0-1.25-0.56-1.25-1.25 c0-0.69,0.56-1.25,1.25-1.25s1.25,0.56,1.25,1.25C18.25,14.69,17.69,15.25,17,15.25z" />
                        </svg>
                        <span className="truncate">{app.androidBundle}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-4 w-4 shrink-0" />
                        <span>{app.role}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4 shrink-0" />
                        <span>{app.members} member{app.members !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between border-t pt-4">
                    <Button size="sm">
                      <SquarePen className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      Last saved {app.lastSaved}
                    </span>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}
