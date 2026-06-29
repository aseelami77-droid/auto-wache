'use client'

import * as React from 'react'
import { Upload, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { uploadGalleryImage } from '@/actions/gallery'
import { useToast } from '@/hooks/use-toast'
import { GALLERY_CATEGORY_LABELS } from '@/lib/constants'
import type { GalleryCategory } from '@/types/database'

const CATEGORIES = Object.entries(GALLERY_CATEGORY_LABELS) as [GalleryCategory, string][]

export function GalleryUpload() {
  const [files, setFiles] = React.useState<File[]>([])
  const [category, setCategory] = React.useState<GalleryCategory>('exterior')
  const [title, setTitle] = React.useState('')
  const [uploading, setUploading] = React.useState(false)
  const { toast } = useToast()

  const handleUpload = async () => {
    if (!files.length) return
    setUploading(true)

    for (const file of files) {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('category', category)
      fd.append('title', title)
      const result = await uploadGalleryImage(fd)
      if (result.error) {
        toast({ title: `Failed: ${file.name}`, description: result.error, variant: 'destructive' })
      }
    }

    toast({ title: `${files.length} image${files.length !== 1 ? 's' : ''} uploaded`, variant: 'success' })
    setFiles([])
    setTitle('')
    setUploading(false)
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5">Category</label>
          <Select value={category} onValueChange={v => setCategory(v as GalleryCategory)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {CATEGORIES.map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Title (optional)</label>
          <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. BMW M5 - Full Detail" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Images *</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={e => setFiles(Array.from(e.target.files ?? []))}
            className="text-sm text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-brand-yellow file:text-brand-black file:font-semibold file:text-xs cursor-pointer"
          />
        </div>
      </div>

      {files.length > 0 && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{files.length} file{files.length !== 1 ? 's' : ''} selected</span>
          <Button onClick={handleUpload} disabled={uploading} size="sm">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
        </div>
      )}
    </div>
  )
}
