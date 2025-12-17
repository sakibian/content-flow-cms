"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Search, 
  Filter, 
  FileText, 
  Image, 
  User, 
  Tag,
  FolderOpen,
  Calendar,
  Eye,
  MoreHorizontal,
  X,
  TrendingUp
} from "lucide-react"

// Mock data for search
const searchResults = {
  content: [
    {
      id: "1",
      title: "Getting Started with ContentFlow",
      type: "Article",
      excerpt: "Learn how to get started with ContentFlow CMS and create your first piece of content.",
      author: "John Doe",
      publishedAt: "2024-01-15",
      status: "Published",
      views: 15432,
      categories: ["Documentation", "Getting Started"],
      tags: ["cms", "tutorial", "contentflow"],
      relevanceScore: 95
    },
    {
      id: "2",
      title: "Best Practices for Content Management",
      type: "Article",
      excerpt: "Discover the best practices for managing content effectively in a modern CMS.",
      author: "Jane Smith",
      publishedAt: "2024-01-14",
      status: "Published",
      views: 12345,
      categories: ["Best Practices"],
      tags: ["cms", "content", "management"],
      relevanceScore: 88
    },
    {
      id: "3",
      title: "How to Optimize Your Content for SEO",
      type: "Article",
      excerpt: "Complete guide to optimizing your content for search engines and improving visibility.",
      author: "John Doe",
      publishedAt: "2024-01-08",
      status: "Published",
      views: 22156,
      categories: ["SEO", "Marketing"],
      tags: ["seo", "optimization", "marketing"],
      relevanceScore: 82
    }
  ],
  media: [
    {
      id: "1",
      title: "Hero Banner",
      type: "image",
      filename: "hero-banner.jpg",
      description: "Main hero banner for the homepage",
      uploadedBy: "John Doe",
      uploadedAt: "2024-01-15",
      size: "245 KB",
      dimensions: "1920x1080",
      mimeType: "image/jpeg",
      relevanceScore: 75
    },
    {
      id: "2",
      title: "Product Shot",
      type: "image",
      filename: "product-shot.png",
      description: "High-quality product feature image",
      uploadedBy: "Jane Smith",
      uploadedAt: "2024-01-14",
      size: "512 KB",
      dimensions: "1200x800",
      mimeType: "image/png",
      relevanceScore: 68
    }
  ],
  users: [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      role: "ADMIN",
      bio: "Senior content manager and CMS administrator",
      contentCount: 45,
      createdAt: "2024-01-15",
      relevanceScore: 60
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      role: "EDITOR",
      bio: "Content editor with expertise in technical writing",
      contentCount: 32,
      createdAt: "2024-01-10",
      relevanceScore: 55
    }
  ],
  categories: [
    {
      id: "1",
      name: "Documentation",
      slug: "documentation",
      description: "Technical documentation and guides",
      contentCount: 15,
      color: "blue",
      relevanceScore: 70
    },
    {
      id: "2",
      name: "Getting Started",
      slug: "getting-started",
      description: "Quick start guides and tutorials",
      contentCount: 8,
      color: "green",
      relevanceScore: 65
    }
  ],
  tags: [
    {
      id: "1",
      name: "cms",
      slug: "cms",
      contentCount: 45,
      color: "blue",
      relevanceScore: 85
    },
    {
      id: "2",
      name: "tutorial",
      slug: "tutorial",
      contentCount: 23,
      color: "green",
      relevanceScore: 78
    }
  ]
}

const recentSearches = [
  "content management",
  "seo optimization",
  "getting started",
  "best practices"
]

const popularSearches = [
  "cms tutorial",
  "content creation",
  "media upload",
  "user management"
]

export function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDate, setSelectedDate] = useState("all")
  const [isSearching, setIsSearching] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const [results, setResults] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true)
      // Simulate API call
      setTimeout(() => {
        setResults(searchResults)
        setIsSearching(false)
      }, 500)
    } else {
      setResults(null)
    }
  }, [searchQuery])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "content":
      case "Article":
      case "Page":
      case "Post":
        return <FileText className="h-4 w-4" />
      case "media":
      case "image":
      case "video":
      case "audio":
        return <Image className="h-4 w-4" alt="Media icon" />
      case "users":
        return <User className="h-4 w-4" />
      case "categories":
        return <FolderOpen className="h-4 w-4" />
      case "tags":
        return <Tag className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Article":
        return "bg-blue-100 text-blue-800"
      case "Page":
        return "bg-purple-100 text-purple-800"
      case "Post":
        return "bg-green-100 text-green-800"
      case "image":
        return "bg-orange-100 text-orange-800"
      case "video":
        return "bg-red-100 text-red-800"
      case "audio":
        return "bg-pink-100 text-pink-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTotalResults = () => {
    if (!results) return 0
    return Object.values(results).reduce((total: number, items: any) => 
      total + (Array.isArray(items) ? items.length : 0), 0
    )
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setResults(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Search</h1>
        <p className="text-muted-foreground">
          Search across all content, media, users, and more.
        </p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for content, media, users, categories, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearSearch}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                </Button>
                
                {showFilters && (
                  <div className="flex items-center gap-2">
                    <Select value={selectedType} onValueChange={setSelectedType}>
                      <SelectTrigger className="w-[120px] h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="content">Content</SelectItem>
                        <SelectItem value="media">Media</SelectItem>
                        <SelectItem value="users">Users</SelectItem>
                        <SelectItem value="categories">Categories</SelectItem>
                        <SelectItem value="tags">Tags</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={selectedDate} onValueChange={setSelectedDate}>
                      <SelectTrigger className="w-[120px] h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any Time</SelectItem>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                        <SelectItem value="year">This Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              {searchQuery && !isSearching && (
                <div className="text-sm text-muted-foreground">
                  Found {getTotalResults()} results
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchQuery && (
        <Card>
          <CardContent className="pt-6">
            {isSearching ? (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-pulse" />
                <p className="text-muted-foreground">Searching...</p>
              </div>
            ) : results ? (
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="all">
                    All ({getTotalResults()})
                  </TabsTrigger>
                  <TabsTrigger value="content">
                    Content ({results.content?.length || 0})
                  </TabsTrigger>
                  <TabsTrigger value="media">
                    Media ({results.media?.length || 0})
                  </TabsTrigger>
                  <TabsTrigger value="users">
                    Users ({results.users?.length || 0})
                  </TabsTrigger>
                  <TabsTrigger value="taxonomy">
                    Taxonomy ({(results.categories?.length || 0) + (results.tags?.length || 0)})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {Object.entries(results).map(([type, items]: [string, any]) => {
                    if (!Array.isArray(items) || items.length === 0) return null
                    
                    return (
                      <div key={type}>
                        <h3 className="text-lg font-semibold mb-3 capitalize">
                          {type} ({items.length})
                        </h3>
                        <div className="space-y-2">
                          {items.slice(0, 3).map((item: any) => (
                            <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                              <div className="flex items-center gap-3">
                                {getTypeIcon(type)}
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-medium">{item.title || item.name}</h4>
                                    {item.type && (
                                      <Badge className={`text-xs ${getTypeColor(item.type)}`}>
                                        {item.type}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {item.excerpt || item.description || item.bio}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs text-muted-foreground">
                                  {item.publishedAt || item.uploadedAt || item.createdAt}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Score: {item.relevanceScore}%
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </TabsContent>

                <TabsContent value="content" className="space-y-4">
                  {results.content?.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{item.title}</h3>
                            <Badge className={`text-xs ${getTypeColor(item.type)}`}>
                              {item.type}
                            </Badge>
                            <Badge className="text-xs bg-green-100 text-green-800">
                              {item.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.excerpt}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>By {item.author}</span>
                            <span>•</span>
                            <span>{item.views} views</span>
                            <span>•</span>
                            <span>{item.publishedAt}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground mb-1">
                          Score: {item.relevanceScore}%
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="media" className="space-y-4">
                  {results.media?.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Image className="h-5 w-5 text-muted-foreground" alt="Media icon" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{item.title}</h3>
                            <Badge className={`text-xs ${getTypeColor(item.type)}`}>
                              {item.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{item.size}</span>
                            <span>•</span>
                            <span>{item.dimensions}</span>
                            <span>•</span>
                            <span>By {item.uploadedBy}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground mb-1">
                          Score: {item.relevanceScore}%
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="users" className="space-y-4">
                  {results.users?.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{item.name}</h3>
                            <Badge className="text-xs bg-blue-100 text-blue-800">
                              {item.role}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.bio}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{item.email}</span>
                            <span>•</span>
                            <span>{item.contentCount} content items</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground mb-1">
                          Score: {item.relevanceScore}%
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="taxonomy" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    {/* Categories */}
                    <div>
                      <h4 className="font-medium mb-3">Categories</h4>
                      <div className="space-y-2">
                        {results.categories?.map((item: any) => (
                          <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                              <FolderOpen className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-xs text-muted-foreground">
                                  {item.contentCount} items
                                </div>
                              </div>
                            </div>
                            <Badge className={`text-xs bg-${item.color}-100 text-${item.color}-800`}>
                              {item.color}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <h4 className="font-medium mb-3">Tags</h4>
                      <div className="space-y-2">
                        {results.tags?.map((item: any) => (
                          <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                              <Tag className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-xs text-muted-foreground">
                                  {item.contentCount} items
                                </div>
                              </div>
                            </div>
                            <Badge className={`text-xs bg-${item.color}-100 text-${item.color}-800`}>
                              {item.color}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Searches */}
      {!searchQuery && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Searches */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Searches</CardTitle>
              <CardDescription>
                Your recent search queries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="w-full text-left p-2 rounded hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{search}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Popular Searches */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Searches</CardTitle>
              <CardDescription>
                Trending searches across the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="w-full text-left p-2 rounded hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{search}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}