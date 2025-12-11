'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { UploadCloud, CheckCircle2 } from 'lucide-react';
import { useDigiVault } from '@/hooks/use-digivault';
import type { Document } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export function UploadDialog() {
  const [isOpen, setOpen] = useState(false);
  const [isUploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState<Document['category'] | ''>('');
  const [docFile, setDocFile] = useState<File | null>(null);
  const [isComplete, setComplete] = useState(false);
  const { addDocument } = useDigiVault();
  const { toast } = useToast();

  const handleUpload = async () => {
    if (!docName || !docCategory || !docFile) {
        toast({
            title: 'Incomplete Information',
            description: 'Please fill out all fields to upload a document.',
            variant: 'destructive',
        });
        return;
    }

    setUploading(true);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) {
          return prev;
        }
        return prev + 5;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      setComplete(true);
      addDocument({ name: docName, category: docCategory, fileName: docFile.name });

      setTimeout(() => {
        resetAndClose();
      }, 1500);
    }, 4000);
  };

  const resetAndClose = () => {
    setOpen(false);
    setTimeout(() => {
        setUploading(false);
        setComplete(false);
        setUploadProgress(0);
        setDocName('');
        setDocCategory('');
        setDocFile(null);
    }, 300); // Wait for dialog close animation
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload New Document</DialogTitle>
          <DialogDescription>
            Add a new document to your secure vault. It will be linked to your Aadhaar number.
          </DialogDescription>
        </DialogHeader>
        {isUploading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            {isComplete ? (
              <>
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                <p className="text-lg font-medium">Upload Complete!</p>
              </>
            ) : (
              <>
                <p className="text-lg font-medium">Uploading...</p>
                <Progress value={uploadProgress} className="w-[60%]" />
                <p className="text-sm text-muted-foreground">{docFile?.name}</p>
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" value={docName} onChange={(e) => setDocName(e.target.value)} className="col-span-3" placeholder="e.g. 12th Marksheet" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select onValueChange={(value: Document['category']) => setDocCategory(value)}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Identity">Identity</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="Health">Health</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="file" className="text-right">
                File
              </Label>
              <Input id="file" type="file" onChange={(e) => setDocFile(e.target.files?.[0] ?? null)} className="col-span-3" />
            </div>
          </div>
        )}
        <DialogFooter>
          {!isUploading && <Button onClick={handleUpload}>Upload</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
