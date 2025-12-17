"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Hash,
  X
} from "lucide-react"

const tagsData = [
  {
    id: "1",
    name: "cms",
    slug: "cms",
    color: "blue",
    contentCount: 45
  },
  {
    id: "2",
    name: "tutorial",
    slug: "tutorial",
    color: "green",
    contentCount: 23
  },
  {
    id: "3",
    name: "contentflow",
    slug: "contentflow",
    color: "purple",
    contentCount: 18
  },
  {
    id: "4",
    name: "content",
    slug: "content",
    color: "orange",
    contentCount: 67
  },
  {
    id: "5",
    name: "management",
    slug: "management",
    color: "pink",
    contentCount: 34
  },
  {
    id: "6",
    name: "updates",
    slug: "updates",
    color: "red",
    contentCount: 12
  },
  {
    id: "7",
    name: "q4",
    slug: "q4",
    color: "indigo",
    contentCount: 8
  },
  {
    id: "8",
    name: "2024",
    slug: "2024",
    color: "yellow",
    contentCount: 56
  },
  {
    id: "9",
    name: "product",
    slug: "product",
    color: "blue",
    contentCount: 89
  },
  {
    id: "10",
    name: "launch",
    slug: "launch",
    color: "green",
    contentCount: 15
  },
  {
    id: "11",
    name: "announcement",
    slug: "announcement",
    color: "purple",
    contentCount: 22
  },
  {
    id: "12",
    name: "seo",
    slug: "seo",
    color: "orange",
    contentCount: 38
  },
  {
    id: "13",
    name: "optimization",
    slug: "optimization",
    color: "pink",
    contentCount: 19
  },
  {
    id: "14",
    name: "marketing",
    slug: "marketing",
    color: "red",
    contentCount: 41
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

interface TagFormData {
  name: string
  slug: string
  color: string
}

const initialFormData: TagFormData = {
  name: "",
  slug: "",
  color: "blue"
}

export function TagsManager() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTag, setEditingTag] = useState<any>(null)
  const [formData, setFormData] = useState<TagFormData>(initialFormData)

  const filteredTags = tagsData.filter(tag => 
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreateTag = () => {
    setEditingTag(null)
    setFormData(initialFormData)
    setIsDialogOpen(true)
  }

  const handleEditTag = (tag: any) => {
    setEditingTag(tag)
    setFormData({
      name: tag.name,
      slug: tag.slug,
      color: tag.color
    })
    setIsDialogOpen(true)
  }

  const handleSaveTag = () => {
    // Simulate API call
    console.log("Saving tag:", formData)
    setIsDialogOpen(false)
    setFormData(initialFormData)
  }

  const handleDeleteTag = (tagId: string) => {
    // Simulate API call
    console.log("Deleting tag:", tagId)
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tags</h1>
          <p className="text-muted-foreground">
            Manage and organize your content tags.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button onClick={handleCreateTag}>
            <Plus className="mr-2 h-4 w-4" />
            New Tag
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tags Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Tags</CardTitle>
          <CardDescription>
            All tags in your content management system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTags.length > 0 ? (
              filteredTags.map((tag) => (
                <div key={tag.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{tag.name}</span>
                        <Badge className={`text-xs ${colorOptions.find(c => c.value === tag.color)?.class}`}>
                          {tag.color}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {tag.contentCount} content items
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditTag(tag)}
                      className="h-8 w-8"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteTag(tag.id)}
                      className="h-8 w-8 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <Hash className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No tags found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tag Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTag ? "Edit Tag" : "Create New Tag"}
            </DialogTitle>
            <DialogDescription>
              {editingTag 
                ? "Update the tag details below."
                : "Create a new tag to organize your content."
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input
                placeholder="Tag name..."
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Slug</label>
              <Input
                placeholder="tag-slug"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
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
              <Button onClick={handleSaveTag}>
                {editingTag ? "Update" : "Create"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}