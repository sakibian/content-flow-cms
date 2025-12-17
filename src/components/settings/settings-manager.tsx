"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Settings, 
  Globe, 
  Mail, 
  Users, 
  Shield, 
  Database,
  Bell,
  Palette,
  Save,
  RefreshCw,
  Download,
  Upload
} from "lucide-react"

const siteSettings = {
  siteName: "ContentFlow",
  siteDescription: "Modern content management system for content creators and marketing teams",
  siteUrl: "https://contentflow.example.com",
  adminEmail: "admin@contentflow.example.com",
  defaultLanguage: "en",
  timezone: "UTC",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "12h",
  postsPerPage: 10,
  allowRegistration: true,
  requireEmailVerification: true,
  defaultUserRole: "AUTHOR"
}

const seoSettings = {
  metaTitle: "ContentFlow - Modern CMS Platform",
  metaDescription: "A modern content management system designed for content creators and marketing teams",
  metaKeywords: "cms, content management, contentflow, content creation",
  ogTitle: "ContentFlow - Modern CMS Platform",
  ogDescription: "A modern content management system designed for content creators and marketing teams",
  ogImage: "/og-image.jpg",
  twitterHandle: "@contentflow",
  robotsEnabled: true,
  robotsContent: "index, follow",
  sitemapEnabled: true,
  canonicalUrls: true
}

const mediaSettings = {
  maxUploadSize: 10,
  allowedImageTypes: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
  allowedVideoTypes: ["mp4", "webm", "mov"],
  allowedAudioTypes: ["mp3", "wav", "ogg"],
  allowedDocumentTypes: ["pdf", "doc", "docx", "txt"],
  autoOptimizeImages: true,
  generateThumbnails: true,
  thumbnailSize: 300,
  maxImageWidth: 1920,
  maxImageHeight: 1080
}

const notificationSettings = {
  emailNotifications: true,
  newContentNotifications: true,
  commentNotifications: true,
  userRegistrationNotifications: true,
  systemUpdateNotifications: true,
  digestFrequency: "weekly",
  notificationEmail: "notifications@contentflow.example.com"
}

const securitySettings = {
  twoFactorAuth: false,
  sessionTimeout: 30,
  maxLoginAttempts: 5,
  lockoutDuration: 15,
  passwordMinLength: 8,
  requireUppercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  forcePasswordChange: 90
}

export function SettingsManager() {
  const [activeTab, setActiveTab] = useState("general")
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    general: siteSettings,
    seo: seoSettings,
    media: mediaSettings,
    notifications: notificationSettings,
    security: securitySettings
  })

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  const updateSetting = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">
            Configure your ContentFlow platform settings.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          {/* Site Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Site Information
              </CardTitle>
              <CardDescription>
                Basic site information and configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Site Name</label>
                  <Input
                    value={settings.general.siteName}
                    onChange={(e) => updateSetting("general", "siteName", e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Site URL</label>
                  <Input
                    value={settings.general.siteUrl}
                    onChange={(e) => updateSetting("general", "siteUrl", e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Site Description</label>
                <Textarea
                  value={settings.general.siteDescription}
                  onChange={(e) => updateSetting("general", "siteDescription", e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Admin Email</label>
                  <Input
                    type="email"
                    value={settings.general.adminEmail}
                    onChange={(e) => updateSetting("general", "adminEmail", e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Default Language</label>
                  <Select value={settings.general.defaultLanguage} onValueChange={(value) => updateSetting("general", "defaultLanguage", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regional Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Regional Settings</CardTitle>
              <CardDescription>
                Timezone and formatting preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timezone</label>
                  <Select value={settings.general.timezone} onValueChange={(value) => updateSetting("general", "timezone", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">GMT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date Format</label>
                  <Select value={settings.general.dateFormat} onValueChange={(value) => updateSetting("general", "dateFormat", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Time Format</label>
                  <Select value={settings.general.timeFormat} onValueChange={(value) => updateSetting("general", "timeFormat", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12h">12-hour</SelectItem>
                      <SelectItem value="24h">24-hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Settings
              </CardTitle>
              <CardDescription>
                User registration and default permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Allow User Registration</div>
                  <div className="text-sm text-muted-foreground">
                    Allow new users to register on the platform
                  </div>
                </div>
                <Switch
                  checked={settings.general.allowRegistration}
                  onCheckedChange={(checked) => updateSetting("general", "allowRegistration", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Require Email Verification</div>
                  <div className="text-sm text-muted-foreground">
                    Users must verify their email address
                  </div>
                </div>
                <Switch
                  checked={settings.general.requireEmailVerification}
                  onCheckedChange={(checked) => updateSetting("general", "requireEmailVerification", checked)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Default User Role</label>
                <Select value={settings.general.defaultUserRole} onValueChange={(value) => updateSetting("general", "defaultUserRole", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="EDITOR">Editor</SelectItem>
                    <SelectItem value="AUTHOR">Author</SelectItem>
                    <SelectItem value="CONTRIBUTOR">Contributor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo" className="space-y-6">
          {/* Meta Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Meta Information</CardTitle>
              <CardDescription>
                SEO meta tags and Open Graph settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Meta Title</label>
                  <Input
                    value={settings.seo.metaTitle}
                    onChange={(e) => updateSetting("seo", "metaTitle", e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Twitter Handle</label>
                  <Input
                    value={settings.seo.twitterHandle}
                    onChange={(e) => updateSetting("seo", "twitterHandle", e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Meta Description</label>
                <Textarea
                  value={settings.seo.metaDescription}
                  onChange={(e) => updateSetting("seo", "metaDescription", e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Meta Keywords</label>
                <Input
                  value={settings.seo.metaKeywords}
                  onChange={(e) => updateSetting("seo", "metaKeywords", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Open Graph */}
          <Card>
            <CardHeader>
              <CardTitle>Open Graph</CardTitle>
              <CardDescription>
                Social media sharing settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">OG Title</label>
                  <Input
                    value={settings.seo.ogTitle}
                    onChange={(e) => updateSetting("seo", "ogTitle", e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">OG Image</label>
                  <Input
                    value={settings.seo.ogImage}
                    onChange={(e) => updateSetting("seo", "ogImage", e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">OG Description</label>
                <Textarea
                  value={settings.seo.ogDescription}
                  onChange={(e) => updateSetting("seo", "ogDescription", e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Advanced SEO */}
          <Card>
            <CardHeader>
              <CardTitle>Advanced SEO</CardTitle>
              <CardDescription>
                Search engine crawling and indexing settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Enable Robots.txt</div>
                  <div className="text-sm text-muted-foreground">
                    Generate robots.txt file
                  </div>
                </div>
                <Switch
                  checked={settings.seo.robotsEnabled}
                  onCheckedChange={(checked) => updateSetting("seo", "robotsEnabled", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Enable Sitemap</div>
                  <div className="text-sm text-muted-foreground">
                    Generate XML sitemap
                  </div>
                </div>
                <Switch
                  checked={settings.seo.sitemapEnabled}
                  onCheckedChange={(checked) => updateSetting("seo", "sitemapEnabled", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Canonical URLs</div>
                  <div className="text-sm text-muted-foreground">
                    Add canonical URLs to content
                  </div>
                </div>
                <Switch
                  checked={settings.seo.canonicalUrls}
                  onCheckedChange={(checked) => updateSetting("seo", "canonicalUrls", checked)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Robots Content</label>
                <Input
                  value={settings.seo.robotsContent}
                  onChange={(e) => updateSetting("seo", "robotsContent", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          {/* Upload Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Settings</CardTitle>
              <CardDescription>
                File upload limits and restrictions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Max Upload Size (MB)</label>
                <Input
                  type="number"
                  value={settings.media.maxUploadSize}
                  onChange={(e) => updateSetting("media", "maxUploadSize", parseInt(e.target.value))}
                />
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Image Width</label>
                  <Input
                    type="number"
                    value={settings.media.maxImageWidth}
                    onChange={(e) => updateSetting("media", "maxImageWidth", parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Image Height</label>
                  <Input
                    type="number"
                    value={settings.media.maxImageHeight}
                    onChange={(e) => updateSetting("media", "maxImageHeight", parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Thumbnail Size</label>
                <Input
                  type="number"
                  value={settings.media.thumbnailSize}
                  onChange={(e) => updateSetting("media", "thumbnailSize", parseInt(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>

          {/* File Types */}
          <Card>
            <CardHeader>
              <CardTitle>Allowed File Types</CardTitle>
              <CardDescription>
                Configure which file types can be uploaded
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Image Types</label>
                <div className="flex flex-wrap gap-2">
                  {settings.media.allowedImageTypes.map((type, index) => (
                    <Badge key={index} variant="secondary">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Video Types</label>
                <div className="flex flex-wrap gap-2">
                  {settings.media.allowedVideoTypes.map((type, index) => (
                    <Badge key={index} variant="secondary">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Audio Types</label>
                <div className="flex flex-wrap gap-2">
                  {settings.media.allowedAudioTypes.map((type, index) => (
                    <Badge key={index} variant="secondary">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Document Types</label>
                <div className="flex flex-wrap gap-2">
                  {settings.media.allowedDocumentTypes.map((type, index) => (
                    <Badge key={index} variant="secondary">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Image Processing */}
          <Card>
            <CardHeader>
              <CardTitle>Image Processing</CardTitle>
              <CardDescription>
                Automatic image optimization and processing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto Optimize Images</div>
                  <div className="text-sm text-muted-foreground">
                    Automatically compress and optimize uploaded images
                  </div>
                </div>
                <Switch
                  checked={settings.media.autoOptimizeImages}
                  onCheckedChange={(checked) => updateSetting("media", "autoOptimizeImages", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Generate Thumbnails</div>
                  <div className="text-sm text-muted-foreground">
                    Create thumbnails for uploaded images
                  </div>
                </div>
                <Switch
                  checked={settings.media.generateThumbnails}
                  onCheckedChange={(checked) => updateSetting("media", "generateThumbnails", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          {/* Email Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email Notifications
              </CardTitle>
              <CardDescription>
                Configure email notification settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Notification Email</label>
                <Input
                  type="email"
                  value={settings.notifications.notificationEmail}
                  onChange={(e) => updateSetting("notifications", "notificationEmail", e.target.value)}
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Enable email notifications
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => updateSetting("notifications", "emailNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">New Content Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Notify when new content is published
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.newContentNotifications}
                    onCheckedChange={(checked) => updateSetting("notifications", "newContentNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Comment Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Notify when new comments are posted
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.commentNotifications}
                    onCheckedChange={(checked) => updateSetting("notifications", "commentNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">User Registration Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Notify when new users register
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.userRegistrationNotifications}
                    onCheckedChange={(checked) => updateSetting("notifications", "userRegistrationNotifications", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">System Update Notifications</div>
                    <div className="text-sm text-muted-foreground">
                      Notify about system updates and maintenance
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.systemUpdateNotifications}
                    onCheckedChange={(checked) => updateSetting("notifications", "systemUpdateNotifications", checked)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Digest Frequency</label>
                <Select value={settings.notifications.digestFrequency} onValueChange={(value) => updateSetting("notifications", "digestFrequency", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* Authentication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Authentication
              </CardTitle>
              <CardDescription>
                Security and authentication settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Two-Factor Authentication</div>
                  <div className="text-sm text-muted-foreground">
                    Enable 2FA for all users
                  </div>
                </div>
                <Switch
                  checked={settings.security.twoFactorAuth}
                  onCheckedChange={(checked) => updateSetting("security", "twoFactorAuth", checked)}
                />
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Session Timeout (minutes)</label>
                  <Input
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => updateSetting("security", "sessionTimeout", parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Login Attempts</label>
                  <Input
                    type="number"
                    value={settings.security.maxLoginAttempts}
                    onChange={(e) => updateSetting("security", "maxLoginAttempts", parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Lockout Duration (minutes)</label>
                <Input
                  type="number"
                  value={settings.security.lockoutDuration}
                  onChange={(e) => updateSetting("security", "lockoutDuration", parseInt(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>

          {/* Password Policy */}
          <Card>
            <CardHeader>
              <CardTitle>Password Policy</CardTitle>
              <CardDescription>
                Password requirements and security policies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Length</label>
                  <Input
                    type="number"
                    value={settings.security.passwordMinLength}
                    onChange={(e) => updateSetting("security", "passwordMinLength", parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Force Password Change (days)</label>
                  <Input
                    type="number"
                    value={settings.security.forcePasswordChange}
                    onChange={(e) => updateSetting("security", "forcePasswordChange", parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Require Uppercase Letters</div>
                    <div className="text-sm text-muted-foreground">
                      Passwords must contain uppercase letters
                    </div>
                  </div>
                  <Switch
                    checked={settings.security.requireUppercase}
                    onCheckedChange={(checked) => updateSetting("security", "requireUppercase", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Require Numbers</div>
                    <div className="text-sm text-muted-foreground">
                      Passwords must contain numbers
                    </div>
                  </div>
                  <Switch
                    checked={settings.security.requireNumbers}
                    onCheckedChange={(checked) => updateSetting("security", "requireNumbers", checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Require Special Characters</div>
                    <div className="text-sm text-muted-foreground">
                      Passwords must contain special characters
                    </div>
                  </div>
                  <Switch
                    checked={settings.security.requireSpecialChars}
                    onCheckedChange={(checked) => updateSetting("security", "requireSpecialChars", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}