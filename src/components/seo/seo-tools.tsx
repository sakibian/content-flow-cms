"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Search, 
  Globe, 
  BarChart3, 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Copy,
  Download,
  RefreshCw,
  Eye,
  Edit,
  TrendingUp,
  TrendingDown,
  Minus
} from "lucide-react"

const seoAuditData = [
  {
    id: "1",
    title: "Getting Started with ContentFlow",
    url: "/getting-started-with-contentflow",
    issues: 2,
    warnings: 1,
    score: 85,
    lastChecked: "2024-01-20",
    status: "Good"
  },
  {
    id: "2",
    title: "Best Practices for Content Management",
    url: "/best-practices-for-content-management",
    issues: 5,
    warnings: 3,
    score: 72,
    lastChecked: "2024-01-19",
    status: "Needs Improvement"
  },
  {
    id: "3",
    title: "How to Optimize Your Content for SEO",
    url: "/how-to-optimize-your-content-for-seo",
    issues: 1,
    warnings: 0,
    score: 92,
    lastChecked: "2024-01-18",
    status: "Excellent"
  },
  {
    id: "4",
    title: "Product Launch Announcement",
    url: "/product-launch-announcement",
    issues: 8,
    warnings: 4,
    score: 65,
    lastChecked: "2024-01-17",
    status: "Poor"
  }
]

const keywordRankings = [
  {
    keyword: "content management system",
    position: 12,
    change: "+3",
    volume: 12000,
    difficulty: 65,
    url: "/getting-started-with-contentflow"
  },
  {
    keyword: "cms tutorial",
    position: 8,
    change: "-1",
    volume: 8500,
    difficulty: 45,
    url: "/getting-started-with-contentflow"
  },
  {
    keyword: "seo optimization",
    position: 15,
    change: "+5",
    volume: 22000,
    difficulty: 78,
    url: "/how-to-optimize-your-content-for-seo"
  },
  {
    keyword: "content creation",
    position: 23,
    change: "+2",
    volume: 18500,
    difficulty: 52,
    url: "/best-practices-for-content-management"
  }
]

const backlinksData = [
  {
    id: "1",
    source: "techblog.example.com",
    url: "https://techblog.example.com/best-cms-platforms",
    anchorText: "ContentFlow CMS",
    domainAuthority: 65,
    linkType: "Dofollow",
    acquired: "2024-01-15",
    status: "Active"
  },
  {
    id: "2",
    source: "marketingguide.example.com",
    url: "https://marketingguide.example.com/content-management-tools",
    anchorText: "modern CMS",
    domainAuthority: 58,
    linkType: "Dofollow",
    acquired: "2024-01-12",
    status: "Active"
  },
  {
    id: "3",
    source: "webdev.example.com",
    url: "https://webdev.example.com/cms-comparison",
    anchorText: "ContentFlow",
    domainAuthority: 72,
    linkType: "Dofollow",
    acquired: "2024-01-10",
    status: "Active"
  }
]

const sitemapData = [
  {
    url: "/",
    priority: "1.0",
    changeFrequency: "weekly",
    lastModified: "2024-01-20",
    status: "Included"
  },
  {
    url: "/getting-started-with-contentflow",
    priority: "0.8",
    changeFrequency: "monthly",
    lastModified: "2024-01-15",
    status: "Included"
  },
  {
    url: "/best-practices-for-content-management",
    priority: "0.7",
    changeFrequency: "monthly",
    lastModified: "2024-01-14",
    status: "Included"
  },
  {
    url: "/how-to-optimize-your-content-for-seo",
    priority: "0.9",
    changeFrequency: "weekly",
    lastModified: "2024-01-08",
    status: "Included"
  }
]

export function SEOTools() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedContent, setSelectedContent] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async (contentId: string) => {
    setIsAnalyzing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-800"
      case "Good":
        return "bg-blue-100 text-blue-800"
      case "Needs Improvement":
        return "bg-yellow-100 text-yellow-800"
      case "Poor":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-blue-600"
    if (score >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const getChangeIcon = (change: string) => {
    if (change.startsWith("+")) {
      return <TrendingUp className="h-4 w-4 text-green-600" />
    } else if (change.startsWith("-")) {
      return <TrendingDown className="h-4 w-4 text-red-600" />
    } else {
      return <Minus className="h-4 w-4 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">SEO Tools</h1>
          <p className="text-muted-foreground">
            Optimize your content for search engines and track SEO performance.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Run Audit
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="audit">SEO Audit</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="backlinks">Backlinks</TabsTrigger>
          <TabsTrigger value="sitemap">Sitemap</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* SEO Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pages Indexed
                </CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Organic Traffic
                </CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45.2K</div>
                <p className="text-xs text-muted-foreground">
                  +18% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Keywords Ranked
                </CardTitle>
                <Search className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">892</div>
                <p className="text-xs text-muted-foreground">
                  +25 from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Backlinks
                </CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">
                  +8 from last month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Top Performing Pages */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Pages</CardTitle>
              <CardDescription>
                Pages with the best SEO performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {seoAuditData
                  .filter(item => item.status === "Excellent" || item.status === "Good")
                  .slice(0, 3)
                  .map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{item.title}</h3>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.url}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getScoreColor(item.score)}`}>
                          {item.score}/100
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.issues} issues, {item.warnings} warnings
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Keyword Changes */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Keyword Changes</CardTitle>
              <CardDescription>
                Significant changes in keyword rankings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {keywordRankings.slice(0, 3).map((keyword, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{keyword.keyword}</div>
                      <div className="text-sm text-muted-foreground">
                        Position #{keyword.position} • Volume: {keyword.volume.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getChangeIcon(keyword.change)}
                      <span className={`text-sm font-medium ${
                        keyword.change.startsWith("+") ? "text-green-600" : 
                        keyword.change.startsWith("-") ? "text-red-600" : "text-gray-600"
                      }`}>
                        {keyword.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          {/* SEO Audit */}
          <Card>
            <CardHeader>
              <CardTitle>SEO Audit Results</CardTitle>
              <CardDescription>
                Comprehensive SEO analysis of your content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Page</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Issues</TableHead>
                      <TableHead>Warnings</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Checked</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {seoAuditData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">
                          {item.title}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {item.url}
                        </TableCell>
                        <TableCell>
                          <div className={`font-bold ${getScoreColor(item.score)}`}>
                            {item.score}/100
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <XCircle className="h-4 w-4 text-red-500" />
                            <span>{item.issues}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            <span>{item.warnings}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {item.lastChecked}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleAnalyze(item.id)}
                              disabled={isAnalyzing}
                              className="h-8 w-8"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-6">
          {/* Keyword Rankings */}
          <Card>
            <CardHeader>
              <CardTitle>Keyword Rankings</CardTitle>
              <CardDescription>
                Track your keyword positions in search results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Keyword</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Change</TableHead>
                      <TableHead>Volume</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {keywordRankings.map((keyword, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {keyword.keyword}
                        </TableCell>
                        <TableCell>
                          <div className="font-bold">#{keyword.position}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {getChangeIcon(keyword.change)}
                            <span className={`text-sm font-medium ${
                              keyword.change.startsWith("+") ? "text-green-600" : 
                              keyword.change.startsWith("-") ? "text-red-600" : "text-gray-600"
                            }`}>
                              {keyword.change}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {keyword.volume.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-muted rounded-full h-2 flex-1">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${keyword.difficulty}%` }}
                              />
                            </div>
                            <span className="text-sm">{keyword.difficulty}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                          {keyword.url}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backlinks" className="space-y-6">
          {/* Backlinks */}
          <Card>
            <CardHeader>
              <CardTitle>Backlink Profile</CardTitle>
              <CardDescription>
                Monitor and analyze your backlink profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Anchor Text</TableHead>
                      <TableHead>Domain Authority</TableHead>
                      <TableHead>Link Type</TableHead>
                      <TableHead>Acquired</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {backlinksData.map((backlink) => (
                      <TableRow key={backlink.id}>
                        <TableCell className="font-medium">
                          <div>
                            <div>{backlink.source}</div>
                            <div className="text-sm text-muted-foreground">
                              {backlink.url}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {backlink.anchorText}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-muted rounded-full h-2 flex-1">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${backlink.domainAuthority}%` }}
                              />
                            </div>
                            <span className="text-sm">{backlink.domainAuthority}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            {backlink.linkType}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {backlink.acquired}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800">
                            {backlink.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sitemap" className="space-y-6">
          {/* Sitemap */}
          <Card>
            <CardHeader>
              <CardTitle>Sitemap Management</CardTitle>
              <CardDescription>
                Manage your XML sitemap and URL settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Sitemap Status</h3>
                    <p className="text-sm text-muted-foreground">
                      Last generated: January 20, 2024
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    <Button>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Regenerate
                    </Button>
                  </div>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>URL</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Change Frequency</TableHead>
                        <TableHead>Last Modified</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sitemapData.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">
                            {item.url}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-full bg-muted rounded-full h-2 flex-1">
                                <div 
                                  className="bg-primary h-2 rounded-full" 
                                  style={{ width: `${parseFloat(item.priority) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm">{item.priority}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {item.changeFrequency}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {item.lastModified}
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">
                              {item.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}