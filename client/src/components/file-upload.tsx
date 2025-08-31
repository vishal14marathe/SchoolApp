import { useCallback, useState } from "react";
import { Upload, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  error?: string;
  className?: string;
  accept?: string;
  maxSize?: number; // in MB
}

export default function FileUpload({ 
  onFileSelect, 
  error, 
  className,
  accept = "image/*",
  maxSize = 5
}: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = useCallback((file: File | null) => {
    if (file && file.size > maxSize * 1024 * 1024) {
      onFileSelect(null);
      return;
    }
    setSelectedFile(file);
    onFileSelect(file);
  }, [onFileSelect, maxSize]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  }, [handleFileSelect]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    onFileSelect(null);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <label className="block text-sm font-medium text-foreground">School Image *</label>
      <div
        className={cn(
          "border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
          dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
          error ? "border-destructive" : ""
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('image-upload')?.click()}
        data-testid="file-upload-area"
      >
        {selectedFile ? (
          <div className="flex items-center justify-center space-x-2">
            <Check className="text-green-500" size={24} />
            <div>
              <p className="text-foreground font-medium">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground mt-1">File selected successfully</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              className="ml-2 text-destructive hover:text-destructive/80"
              data-testid="button-remove-file"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <Upload className="mx-auto text-muted-foreground mb-2" size={32} />
            <p className="text-muted-foreground">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to {maxSize}MB</p>
          </>
        )}
        
        <input
          type="file"
          accept={accept}
          className="hidden"
          id="image-upload"
          onChange={handleInputChange}
          data-testid="input-file"
        />
      </div>
      {error && (
        <p className="text-destructive text-sm" data-testid="text-file-error">{error}</p>
      )}
    </div>
  );
}
