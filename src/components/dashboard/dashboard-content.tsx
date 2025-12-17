"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Image, 
  Users, 
  Eye, 
  TrendingUp, 
  Clock,
  Plus,
  MoreHorizontal
} from "lucide-react"

const stats = [
  {
    name: "Total Content",
    value: "1,234",
    change: "+12%",
    changeType: "positive" as const,
    icon: FileText,
  },
  {
    name: "Media Files",
    value: "5,678",
    change: "+8%",
    changeType: "positive" as const,
    icon: Image,
  },
  {
    name: "Active Users",
    value: "89",
    change: "+3%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "Page Views",
    value: "45.2K",
    change: "+18%",
    changeType: "positive" as const,
    icon: Eye,
  },
]

const recentContent = [
  {
    id: 1,
    title: "Getting Started with ContentFlow",
    type: "Article",
    status: "Published",
    author: "John Doe",
    views: 1234,
    publishedAt: "2 hours ago",
  },
  {
    id: 2,
    title: "Best Practices for Content Management",
    type: "Article",
    status: "Draft",
    author: "Jane Smith",
    views: 0,
    publishedAt: "5 hours ago",
  },
  {
    id: 3,
    title: "Company Updates Q4 2024",
    type: "Page",
    status: "Review",
    author: "Mike Johnson",
    views: 892,
    publishedAt: "1 day ago",
  },
  {
    id: 4,
    title: "Product Launch Announcement",
    type: "Post",
    status: "Published",
    author: "Sarah Wilson",
    views: 3456,
    publishedAt: "2 days ago",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Published":
      return "bg-green-100 text-green-800"
    case "Draft":
      return "bg-gray-100 text-gray-800"
    case "Review":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to ContentFlow CMS. Here's what's happening with your content.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Content
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">
                  {stat.change}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Content */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Content</CardTitle>
            <CardDescription>
              Latest content updates and activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentContent.map((content) => (
                <div key={content.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{content.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {content.type}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(content.status)}`}>
                        {content.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>By {content.author}</span>
                      <span>•</span>
                      <span>{content.views} views</span>
                      <span>•</span>
                      <span>{content.publishedAt}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to get you started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Create New Article
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Image className="mr-2 h-4 w-4" alt="Upload media icon" />
              Upload Media
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Manage Users
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest activities across your CMS
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">John Doe</span> published 
                  <span className="font-medium">Getting Started with ContentFlow</span>
                </p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Image className="h-4 w-4 text-green-600" alt="Media icon" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">Jane Smith</span> uploaded 5 new images
                </p>
                <p className="text-xs text-muted-foreground">4 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-purple-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">Mike Johnson</span> joined the team
                </p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}