"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Save, 
  Eye, 
  X, 
  Plus,
  Tag,
  FolderOpen,
  Search,
  Image,
  FileText,
  Globe,
  Settings
} from "lucide-react"

// Mock data for categories and tags
const categories = [
  { id: "1", name: "Documentation", color: "blue" },
  { id: "2", name: "Getting Started", color: "green" },
  { id: "3", name: "Best Practices", color: "purple" },
  { id: "4", name: "Company News", color: "orange" },
  { id: "5", name: "Product", color: "pink" },
  { id: "6", name: "Announcements", color: "red" },
  { id: "7", name: "SEO", color: "indigo" },
  { id: "8", name: "Marketing", color: "yellow" },
]

const tags = [
  { id: "1", name: "cms", color: "blue" },
  { id: "2", name: "tutorial", color: "green" },
  { id: "3", name: "contentflow", color: "purple" },
  { id: "4", name: "content", color: "orange" },
  { id: "5", name: "management", color: "pink" },
  { id: "6", name: "updates", color: "red" },
  { id: "7", name: "q4", color: "indigo" },
  { id: "8", name: "2024", color: "yellow" },
  { id: "9", name: "product", color: "blue" },
  { id: "10", name: "launch", color: "green" },
  { id: "11", name: "announcement", color: "purple" },
  { id: "12", name: "seo", color: "orange" },
  { id: "13", name: "optimization", color: "pink" },
  { id: "14", name: "marketing", color: "red" },
]

const initialContent = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  contentType: "ARTICLE",
  status: "DRAFT",
  featured: false,
  categories: [],
  tags: [],
  seo: {
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    canonicalUrl: "",
    robots: "index, follow"
  }
}

export function ContentEditor() {
  const [content, setContent] = useState(initialContent)
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (field: string, value: any) => {
    setContent(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSeoChange = (field: string, value: string) => {
    setContent(prev => ({
      ...prev,
      seo: {
        ...prev.seo,
        [field]: value
      }
    }))
  }

  const handleCategoryToggle = (categoryId: string) => {
    setContent(prev => ({
      ...prev,
      categories: prev.categories.includes(categoryId)
        ? prev.categories.filter(id => id !== categoryId)
        : [...prev.categories, categoryId]
    }))
  }

  const handleTagToggle = (tagId: string) => {
    setContent(prev => ({
      ...prev,
      tags: prev.tags.includes(tagId)
        ? prev.tags.filter(id => id !== tagId)
        : [...prev.tags, tagId]
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    // Show success message
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleTitleChange = (title: string) => {
    handleInputChange("title", title)
    if (!content.slug) {
      handleInputChange("slug", generateSlug(title))
    }
    if (!content.seo.metaTitle) {
      handleSeoChange("metaTitle", title)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create Content</h1>
          <p className="text-muted-foreground">
            Create and edit your content with our powerful editor.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Enter the basic details for your content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  placeholder="Enter content title..."
                  value={content.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Slug</label>
                <Input
                  placeholder="content-slug"
                  value={content.slug}
                  onChange={(e) => handleInputChange("slug", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Excerpt</label>
                <Textarea
                  placeholder="Brief description of your content..."
                  value={content.excerpt}
                  onChange={(e) => handleInputChange("excerpt", e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Content Type</label>
                  <Select value={content.contentType} onValueChange={(value) => handleInputChange("contentType", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ARTICLE">Article</SelectItem>
                      <SelectItem value="PAGE">Page</SelectItem>
                      <SelectItem value="POST">Post</SelectItem>
                      <SelectItem value="PRODUCT">Product</SelectItem>
                      <SelectItem value="EVENT">Event</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select value={content.status} onValueChange={(value) => handleInputChange("status", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DRAFT">Draft</SelectItem>
                      <SelectItem value="REVIEW">Review</SelectItem>
                      <SelectItem value="PUBLISHED">Published</SelectItem>
                      <SelectItem value="ARCHIVED">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Content Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Content</CardTitle>
              <CardDescription>
                Write your content using the rich text editor
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="min-h-[400px] border rounded-md p-4 bg-muted/50">
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <FileText className="h-12 w-12 mx-auto mb-2" />
                    <p>Rich Text Editor</p>
                    <p className="text-sm">MDX Editor will be integrated here</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5" />
                Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`category-${category.id}`}
                      checked={content.categories.includes(category.id)}
                      onChange={() => handleCategoryToggle(category.id)}
                      className="mr-2"
                    />
                    <label
                      htmlFor={`category-${category.id}`}
                      className="text-sm cursor-pointer flex items-center gap-2"
                    >
                      <Badge variant="outline" className={`bg-${category.color}-100 text-${category.color}-800`}>
                        {category.name}
                      </Badge>
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5" />
                Tags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tags.map((tag) => (
                  <div key={tag.id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`tag-${tag.id}`}
                      checked={content.tags.includes(tag.id)}
                      onChange={() => handleTagToggle(tag.id)}
                      className="mr-2"
                    />
                    <label
                      htmlFor={`tag-${tag.id}`}
                      className="text-sm cursor-pointer flex items-center gap-2"
                    >
                      <Badge variant="outline" className={`bg-${tag.color}-100 text-${tag.color}-800`}>
                        {tag.name}
                      </Badge>
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* SEO Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                SEO Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Meta Title</label>
                <Input
                  placeholder="SEO title..."
                  value={content.seo.metaTitle}
                  onChange={(e) => handleSeoChange("metaTitle", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Meta Description</label>
                <Textarea
                  placeholder="SEO description..."
                  value={content.seo.metaDescription}
                  onChange={(e) => handleSeoChange("metaDescription", e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Meta Keywords</label>
                <Input
                  placeholder="keyword1, keyword2, keyword3"
                  value={content.seo.metaKeywords}
                  onChange={(e) => handleSeoChange("metaKeywords", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}