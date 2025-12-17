"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Upload, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Download, 
  Trash2, 
  Edit,
  Eye,
  Image as ImageIcon,
  File,
  Video,
  Music,
  Archive,
  Calendar,
  User
} from "lucide-react"

const mediaData = [
  {
    id: "1",
    filename: "hero-banner.jpg",
    originalName: "Hero Banner.jpg",
    path: "/uploads/hero-banner.jpg",
    size: 245760,
    mimeType: "image/jpeg",
    width: 1920,
    height: 1080,
    altText: "Hero banner for homepage",
    title: "Hero Banner",
    description: "Main hero banner for the homepage",
    uploadedBy: "John Doe",
    uploadedAt: "2024-01-15",
    type: "image"
  },
  {
    id: "2",
    filename: "product-shot.png",
    originalName: "Product Shot.png",
    path: "/uploads/product-shot.png",
    size: 512000,
    mimeType: "image/png",
    width: 1200,
    height: 800,
    altText: "Product feature image",
    title: "Product Shot",
    description: "High-quality product feature image",
    uploadedBy: "Jane Smith",
    uploadedAt: "2024-01-14",
    type: "image"
  },
  {
    id: "3",
    filename: "tutorial-video.mp4",
    originalName: "Tutorial Video.mp4",
    path: "/uploads/tutorial-video.mp4",
    size: 10485760,
    mimeType: "video/mp4",
    duration: 300,
    altText: "Tutorial video",
    title: "Tutorial Video",
    description: "Step-by-step tutorial video",
    uploadedBy: "Mike Johnson",
    uploadedAt: "2024-01-13",
    type: "video"
  },
  {
    id: "4",
    filename: "document.pdf",
    originalName: "User Guide.pdf",
    path: "/uploads/document.pdf",
    size: 1024000,
    mimeType: "application/pdf",
    altText: "User guide document",
    title: "User Guide",
    description: "Complete user guide documentation",
    uploadedBy: "Sarah Wilson",
    uploadedAt: "2024-01-12",
    type: "document"
  },
  {
    id: "5",
    filename: "logo.svg",
    originalName: "Company Logo.svg",
    path: "/uploads/logo.svg",
    size: 8192,
    mimeType: "image/svg+xml",
    altText: "Company logo",
    title: "Company Logo",
    description: "Official company logo",
    uploadedBy: "John Doe",
    uploadedAt: "2024-01-11",
    type: "image"
  },
  {
    id: "6",
    filename: "background-music.mp3",
    originalName: "Background Music.mp3",
    path: "/uploads/background-music.mp3",
    size: 3145728,
    mimeType: "audio/mpeg",
    duration: 180,
    altText: "Background music",
    title: "Background Music",
    description: "Background music for videos",
    uploadedBy: "Jane Smith",
    uploadedAt: "2024-01-10",
    type: "audio"
  }
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case "image":
      return <ImageIcon className="h-8 w-8" />
    case "video":
      return <Video className="h-8 w-8" />
    case "audio":
      return <Music className="h-8 w-8" />
    case "document":
      return <File className="h-8 w-8" />
    default:
      return <Archive className="h-8 w-8" />
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "image":
      return "bg-blue-100 text-blue-800"
    case "video":
      return "bg-red-100 text-red-800"
    case "audio":
      return "bg-green-100 text-green-800"
    case "document":
      return "bg-purple-100 text-purple-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

export function MediaLibrary() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const filteredMedia = mediaData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.originalName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || item.type === typeFilter
    
    return matchesSearch && matchesType
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    
    setIsUploading(true)
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsUploading(false)
    setSelectedFile(null)
    // Reset file input
    const fileInput = document.getElementById('file-upload') as HTMLInputElement
    if (fileInput) fileInput.value = ''
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Media Library</h1>
          <p className="text-muted-foreground">
            Manage and organize all your media files.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload Media
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Media</DialogTitle>
                <DialogDescription>
                  Select a file to upload to your media library.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <input
                    id="file-upload"
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                  />
                  <label
                    htmlFor="file-upload"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/50"
                  >
                    <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Images, videos, audio, documents (MAX. 10MB)
                    </p>
                  </label>
                </div>
                
                {selectedFile && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(selectedFile.size)}
                        </p>
                      </div>
                      <Button onClick={() => setSelectedFile(null)} variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setSelectedFile(null)}>
                    Cancel
                  </Button>
                  <Button onClick={handleUpload} disabled={!selectedFile || isUploading}>
                    {isUploading ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search media..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="image">Images</SelectItem>
                  <SelectItem value="video">Videos</SelectItem>
                  <SelectItem value="audio">Audio</SelectItem>
                  <SelectItem value="document">Documents</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Media Files</CardTitle>
          <CardDescription>
            Showing {filteredMedia.length} of {mediaData.length} items
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMedia.map((item) => (
              <div key={item.id} className="border rounded-lg overflow-hidden group">
                <div className="aspect-square bg-muted flex items-center justify-center relative">
                  {item.type === "image" ? (
                    <img
                      src={item.path}
                      alt={item.altText}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-muted-foreground">
                      {getTypeIcon(item.type)}
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button size="icon" variant="secondary">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm truncate">{item.title}</h3>
                    <Badge className={`text-xs ${getTypeColor(item.type)}`}>
                      {item.type}
                    </Badge>
                  </div>
                  
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {item.uploadedBy}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.uploadedAt).toLocaleDateString()}
                    </div>
                    <div>{formatFileSize(item.size)}</div>
                    {item.duration && (
                      <div>Duration: {formatDuration(item.duration)}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}