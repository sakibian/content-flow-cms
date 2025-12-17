"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  Users, 
  MousePointer, 
  Share2,
  Heart,
  MessageCircle,
  Clock,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Download,
  Globe,
  ExternalLink
} from "lucide-react"

const overviewStats = [
  {
    name: "Total Views",
    value: "125,432",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Eye,
  },
  {
    name: "Unique Visitors",
    value: "45,678",
    change: "+8.3%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "Avg. Time on Page",
    value: "3:42",
    change: "+0:15",
    changeType: "positive" as const,
    icon: Clock,
  },
  {
    name: "Bounce Rate",
    value: "42.3%",
    change: "-2.1%",
    changeType: "positive" as const,
    icon: Activity,
  }
]

const contentPerformance = [
  {
    id: "1",
    title: "Getting Started with ContentFlow",
    views: 15432,
    uniqueViews: 12450,
    avgTime: 245,
    bounceRate: 38.5,
    shares: 156,
    likes: 89,
    comments: 23,
    publishedAt: "2024-01-15"
  },
  {
    id: "2",
    title: "Best Practices for Content Management",
    views: 12345,
    uniqueViews: 9876,
    avgTime: 189,
    bounceRate: 45.2,
    shares: 98,
    likes: 67,
    comments: 15,
    publishedAt: "2024-01-14"
  },
  {
    id: "3",
    title: "How to Optimize Your Content for SEO",
    views: 22156,
    uniqueViews: 18765,
    avgTime: 312,
    bounceRate: 32.1,
    shares: 234,
    likes: 156,
    comments: 45,
    publishedAt: "2024-01-08"
  }
]

const trafficSources = [
  { source: "Organic Search", visits: 45678, percentage: 36.5, change: "+5.2%" },
  { source: "Direct", visits: 32145, percentage: 25.7, change: "+2.1%" },
  { source: "Social Media", visits: 23456, percentage: 18.8, change: "+8.7%" },
  { source: "Referral", visits: 15678, percentage: 12.6, change: "-1.3%" },
  { source: "Email", visits: 7890, percentage: 6.3, change: "+3.4%" }
]

const deviceStats = [
  { device: "Desktop", users: 67890, percentage: 54.2, change: "+2.1%" },
  { device: "Mobile", users: 45678, percentage: 36.6, change: "+5.8%" },
  { device: "Tablet", users: 11234, percentage: 9.0, change: "-0.5%" }
]

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const formatNumber = (num: number) => {
  return new Intl.NumberFormat().format(num)
}

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">
            Track your content performance and user engagement.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Analytics Integration Notice */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-blue-900 mb-1">Demo Analytics Dashboard</h3>
              <p className="text-sm text-blue-700 mb-3">
                This is a demonstration analytics dashboard with mock data. To connect real analytics, you would need to integrate with Google Analytics, Plausible, or another analytics service.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-blue-700 border-blue-300 hover:bg-blue-100">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Google Analytics Setup
                </Button>
                <Button variant="outline" size="sm" className="text-blue-700 border-blue-300 hover:bg-blue-100">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Plausible Analytics
                </Button>
                <Button variant="outline" size="sm" className="text-blue-700 border-blue-300 hover:bg-blue-100">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Self-Hosted Analytics
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {overviewStats.map((stat) => (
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
                    <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                      {stat.changeType === "positive" ? (
                        <TrendingUp className="inline h-3 w-3 mr-1" />
                      ) : (
                        <TrendingDown className="inline h-3 w-3 mr-1" />
                      )}
                      {stat.change}
                    </span>{" "}
                    from last period
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Traffic Sources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Traffic Sources
                </CardTitle>
                <CardDescription>
                  Where your visitors are coming from
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trafficSources.map((source) => (
                    <div key={source.source} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{source.source}</span>
                          <span className="text-sm text-muted-foreground">
                            {formatNumber(source.visits)} ({source.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${source.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="ml-4">
                        <Badge 
                          variant={source.change.startsWith("+") ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {source.change}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Device Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Device Distribution
                </CardTitle>
                <CardDescription>
                  Visitor devices and platforms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deviceStats.map((device) => (
                    <div key={device.device} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{device.device}</span>
                          <span className="text-sm text-muted-foreground">
                            {formatNumber(device.users)} ({device.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${device.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="ml-4">
                        <Badge 
                          variant={device.change.startsWith("+") ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {device.change}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          {/* Content Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Content Performance</CardTitle>
              <CardDescription>
                Top performing content pieces
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentPerformance.map((content) => (
                  <div key={content.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium">{content.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {new Date(content.publishedAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-blue-600">
                          <Eye className="h-4 w-4" />
                          <span className="text-lg font-bold">{formatNumber(content.views)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Total Views</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-green-600">
                          <Users className="h-4 w-4" />
                          <span className="text-lg font-bold">{formatNumber(content.uniqueViews)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Unique Views</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-purple-600">
                          <Clock className="h-4 w-4" />
                          <span className="text-lg font-bold">{formatTime(content.avgTime)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Avg. Time</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-orange-600">
                          <Activity className="h-4 w-4" />
                          <span className="text-lg font-bold">{content.bounceRate}%</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Bounce Rate</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3 pt-3 border-t">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Share2 className="h-3 w-3" />
                          {content.shares} shares
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {content.likes} likes
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {content.comments} comments
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>Visitor Demographics</CardTitle>
                <CardDescription>
                  Audience breakdown by location and demographics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Globe className="h-12 w-12 mx-auto mb-2" />
                  <p>Demographics data will be displayed here</p>
                  <p className="text-xs mt-2">Connect Google Analytics for real data</p>
                </div>
              </CardContent>
            </Card>

            {/* Behavior */}
            <Card>
              <CardHeader>
                <CardTitle>User Behavior</CardTitle>
                <CardDescription>
                  How users interact with your content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <MousePointer className="h-12 w-12 mx-auto mb-2" />
                  <p>Behavior analytics will be displayed here</p>
                  <p className="text-xs mt-2">Connect Google Analytics for real data</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Real-time */}
            <Card>
              <CardHeader>
                <CardTitle>Real-time Traffic</CardTitle>
                <CardDescription>
                  Current visitors on your site
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Activity className="h-12 w-12 mx-auto mb-2" />
                  <p>Real-time data will be displayed here</p>
                  <p className="text-xs mt-2">Connect Google Analytics for real data</p>
                </div>
              </CardContent>
            </Card>

            {/* Acquisition */}
            <Card>
              <CardHeader>
                <CardTitle>Acquisition Channels</CardTitle>
                <CardDescription>
                  How users find your content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                  <p>Acquisition data will be displayed here</p>
                  <p className="text-xs mt-2">Connect Google Analytics for real data</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}