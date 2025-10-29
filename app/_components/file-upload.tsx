'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X, File, Image as ImageIcon, Video } from 'lucide-react';
import { cn, formatFileSize, isImageFile, isVideoFile } from '@/app/_lib/utils';
import Image from 'next/image';

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  preview?: string;
}

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  onFilesChange: (files: UploadedFile[]) => void;
  value?: UploadedFile[];
  className?: string;
}

export function FileUpload({
  accept = 'image/*,video/*',
  multiple = true,
  maxSize = 10 * 1024 * 1024,
  maxFiles = 5,
  onFilesChange,
  value = [],
  className,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newFiles: UploadedFile[] = [];

    Array.from(files).forEach((file) => {
      // Check file size
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large. Maximum size is ${formatFileSize(maxSize)}`);
        return;
      }

      // Check max files
      if (value.length + newFiles.length >= maxFiles) {
        alert(`Maximum ${maxFiles} files allowed`);
        return;
      }

      // Create preview URL
      const url = URL.createObjectURL(file);

      newFiles.push({
        id: `${Date.now()}-${file.name}`,
        name: file.name,
        size: file.size,
        type: file.type,
        url,
        preview: url,
      });
    });

    if (multiple) {
      onFilesChange([...value, ...newFiles]);
    } else {
      onFilesChange(newFiles);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (id: string) => {
    const updatedFiles = value.filter((file) => file.id !== id);
    onFilesChange(updatedFiles);
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50'
        )}
      >
        <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
        <p className="text-sm font-medium mb-1">
          Drop files here or <span className="text-primary">browse</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {accept.includes('image') && 'Images'}
          {accept.includes('video') && (accept.includes('image') ? ' & videos' : 'Videos')} up to{' '}
          {formatFileSize(maxSize)}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
      </div>

      {/* File List */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {value.map((file) => (
            <FilePreview key={file.id} file={file} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilePreview({ file, onRemove }: { file: UploadedFile; onRemove: (id: string) => void }) {
  const isImage = isImageFile(file.name);
  const isVideo = isVideoFile(file.name);

  return (
    <div className="relative group rounded-lg border bg-card overflow-hidden">
      {/* Preview */}
      <div className="aspect-video bg-muted flex items-center justify-center">
        {isImage && file.preview && (
          <Image src={file.preview} alt={file.name} fill className="object-cover" />
        )}
        {isVideo && (
          <Video className="w-12 h-12 text-muted-foreground" />
        )}
        {!isImage && !isVideo && (
          <File className="w-12 h-12 text-muted-foreground" />
        )}
      </div>

      {/* File Info */}
      <div className="p-3">
        <p className="text-sm font-medium truncate" title={file.name}>
          {file.name}
        </p>
        <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
      </div>

      {/* Remove Button */}
      <Button
        type="button"
        variant="destructive"
        size="sm"
        className="absolute top-2 right-2 h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(file.id);
        }}
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
