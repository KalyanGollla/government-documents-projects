'use client';

import { useDigiVault } from '@/hooks/use-digivault';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Share2, Trash2, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';

const categoryColors: { [key: string]: string } = {
  Identity: 'bg-blue-100 text-blue-800',
  Education: 'bg-green-100 text-green-800',
  Health: 'bg-red-100 text-red-800',
  Other: 'bg-gray-100 text-gray-800',
};

export function DocumentsTable() {
  const { documents, deleteDocument } = useDigiVault();
  const { toast } = useToast();

  const handleShare = (docName: string) => {
    navigator.clipboard.writeText(`https://digivault.example/share/${docName.replace(/\s/g, '-')}`);
    toast({
      title: 'Link Copied',
      description: `A shareable link for ${docName} has been copied to your clipboard.`,
    });
  };

  return (
    <motion.div 
      className="rounded-lg border bg-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%]">Document Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Upload Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.length > 0 ? (
            documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    {doc.name}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`${categoryColors[doc.category] || categoryColors['Other']} border-transparent`}>
                    {doc.category}
                  </Badge>
                </TableCell>
                <TableCell>{format(parseISO(doc.uploadDate), 'MM/dd/yyyy')}</TableCell>
                <TableCell className="text-right">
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
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => deleteDocument(doc.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center">
                No documents found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </motion.div>
  );
}
