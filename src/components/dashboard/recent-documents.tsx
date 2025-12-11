'use client';

import { useDigiVault } from '@/hooks/use-digivault';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, MoreHorizontal, Share2, Trash2 } from 'lucide-react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { format, parseISO } from 'date-fns';

export default function RecentDocuments() {
  const { documents, deleteDocument } = useDigiVault();
  const { toast } = useToast();
  const recentDocs = documents.slice(0, 5);

  const handleShare = (docName: string) => {
    navigator.clipboard.writeText(`https://digivault.example/share/${docName.replace(/\s/g, '-')}`);
    toast({
      title: 'Link Copied',
      description: `A shareable link for ${docName} has been copied to your clipboard.`,
    });
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">Recent Documents</h2>
      <Card>
        <CardContent className="p-6">
          {recentDocs.length > 0 ? (
            <ul className="space-y-4">
              {recentDocs.map((doc) => (
                <li key={doc.id} className="flex items-center justify-between rounded-md p-2 hover:bg-muted/50">
                  <div className="flex items-center gap-4">
                    <FileText className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-semibold">{doc.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Uploaded on {format(parseISO(doc.uploadDate), 'MM/dd/yyyy')}
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleShare(doc.name)}>
                        <Share2 className="mr-2 h-4 w-4" />
                        <span>Share</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => deleteDocument(doc.id)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center text-muted-foreground">
              No documents uploaded yet.
            </div>
          )}
        </CardContent>
        {documents.length > 5 && (
            <div className="border-t p-4 text-center">
                <Link href="/documents" className="text-sm font-medium text-primary hover:underline">
                    View All Documents
                </Link>
            </div>
        )}
      </Card>
    </div>
  );
}
