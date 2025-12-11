'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { getSuggestedDocuments } from '@/lib/actions';
import { Skeleton } from '../ui/skeleton';
import { FileText, Wand2 } from 'lucide-react';

interface AISuggestionDialogProps {
  categoryName: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function AISuggestionDialog({ categoryName, isOpen, onOpenChange }: AISuggestionDialogProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && categoryName) {
      const fetchSuggestions = async () => {
        setIsLoading(true);
        setSuggestions([]);
        const result = await getSuggestedDocuments(categoryName);
        setSuggestions(result);
        setIsLoading(false);
      };
      fetchSuggestions();
    }
  }, [isOpen, categoryName]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-accent" />
            Document Suggestions
          </DialogTitle>
          <DialogDescription>
            For the <span className="font-semibold text-primary">{categoryName}</span> service, we suggest having these documents ready:
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                 <div key={i} className="flex items-center space-x-4">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-4 w-48" />
                </div>
              ))}
            </div>
          ) : (
            <ul className="space-y-3">
              {suggestions.map((doc, index) => (
                <li key={index} className="flex items-center gap-3 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
