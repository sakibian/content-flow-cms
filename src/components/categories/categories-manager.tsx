"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  FolderOpen,
  Folder,
  ChevronRight,
  Hash
} from "lucide-react"

const categoriesData = [
  {
    id: "1",
    name: "Documentation",
    slug: "documentation",
    description: "Technical documentation and guides",
    color: "blue",
    parentId: null,
    contentCount: 15,
    children: [
      {
        id: "2",
        name: "Getting Started",
        slug: "getting-started",
        description: "Quick start guides and tutorials",
        color: "green",
        parentId: "1",
        contentCount: 8,
        children: []
      },
      {
        id: "3",
        name: "API Reference",
        slug: "api-reference",
        description: "Complete API documentation",
        color: "purple",
        parentId: "1",
        contentCount: 7,
        children: []
      }
    ]
  },
  {
    id: "4",
    name: "Company News",
    slug: "company-news",
    description: "Latest company updates and announcements",
    color: "orange",
    parentId: null,
    contentCount: 12,
    children: []
  },
  {
    id: "5",
    name: "Product",
    slug: "product",
    description: "Product-related content and updates",
    color: "pink",
    parentId: null,
    contentCount: 23,
    children: [
      {
        id: "6",
        name: "Features",
        slug: "features",
        description: "Product features and capabilities",
        color: "red",
        parentId: "5",
        contentCount: 15,
        children: []
      },
      {
        id: "7",
        name: "Releases",
        slug: "releases",
        description: "Product release notes and updates",
        color: "indigo",
        parentId: "5",
        contentCount: 8,
        children: []
      }
    ]
  }
]

const colorOptions = [
  { name: "Blue", value: "blue", class: "bg-blue-100 text-blue-800" },
  { name: "Green", value: "green", class: "bg-green-100 text-green-800" },
  { name: "Purple", value: "purple", class: "bg-purple-100 text-purple-800" },
  { name: "Orange", value: "orange", class: "bg-orange-100 text-orange-800" },
  { name: "Pink", value: "pink", class: "bg-pink-100 text-pink-800" },
  { name: "Red", value: "red", class: "bg-red-100 text-red-800" },
  { name: "Indigo", value: "indigo", class: "bg-indigo-100 text-indigo-800" },
  { name: "Yellow", value: "yellow", class: "bg-yellow-100 text-yellow-800" }
]

interface CategoryFormData {
  name: string
  slug: string
  description: string
  color: string
  parentId: string | null
}

const initialFormData: CategoryFormData = {
  name: "",
  slug: "",
  description: "",
  color: "blue",
  parentId: null
}

export function CategoriesManager() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [formData, setFormData] = useState<CategoryFormData>(initialFormData)

  const filteredCategories = categoriesData.filter(category => 
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreateCategory = () => {
    setEditingCategory(null)
    setFormData(initialFormData)
    setIsDialogOpen(true)
  }

  const handleEditCategory = (category: any) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description,
      color: category.color,
      parentId: category.parentId
    })
    setIsDialogOpen(true)
  }

  const handleSaveCategory = () => {
    // Simulate API call
    console.log("Saving category:", formData)
    setIsDialogOpen(false)
    setFormData(initialFormData)
  }

  const handleDeleteCategory = (categoryId: string) => {
    // Simulate API call
    console.log("Deleting category:", categoryId)
  }

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleNameChange = (name: string) => {
    setFormData(prev => ({
      ...prev,
      name,
      slug: generateSlug(name)
    }))
  }

  const renderCategoryTree = (categories: any[], level = 0) => {
    return categories.map((category) => (
      <div key={category.id} className="space-y-2">
        <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
          <div className="flex items-center gap-3">
            {level > 0 && (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <FolderOpen className="h-5 w-5 text-muted-foreground" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium">{category.name}</h3>
                <Badge className={`text-xs ${colorOptions.find(c => c.value === category.color)?.class}`}>
                  {category.color}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{category.description}</p>
              <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                <span>Slug: {category.slug}</span>
                <span>•</span>
                <span>{category.contentCount} content items</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEditCategory(category)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDeleteCategory(category.id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {category.children.length > 0 && (
          <div className="ml-6">
            {renderCategoryTree(category.children, level + 1)}
          </div>
        )}
      </div>
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-muted-foreground">
            Manage and organize your content categories.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button onClick={handleCreateCategory}>
            <Plus className="mr-2 h-4 w-4" />
            New Category
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories List */}
      <Card>
        <CardHeader>
          <CardTitle>Categories</CardTitle>
          <CardDescription>
            Hierarchical organization of your content categories
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredCategories.length > 0 ? (
              renderCategoryTree(filteredCategories)
            ) : (
              <div className="text-center py-8">
                <Folder className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No categories found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Category Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? "Edit Category" : "Create New Category"}
            </DialogTitle>
            <DialogDescription>
              {editingCategory 
                ? "Update the category details below."
                : "Create a new category to organize your content."
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input
                placeholder="Category name..."
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Slug</label>
              <Input
                placeholder="category-slug"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                placeholder="Category description..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Color</label>
              <div className="grid grid-cols-4 gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={`p-2 rounded border text-xs font-medium ${
                      formData.color === color.value 
                        ? 'ring-2 ring-primary' 
                        : 'hover:bg-muted'
                    } ${color.class}`}
                    onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                  >
                    {color.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveCategory}>
                {editingCategory ? "Update" : "Create"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}