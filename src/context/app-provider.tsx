'use client';

import { createContext, useState, ReactNode, useCallback } from 'react';
import { initialDocuments, user as initialUser } from '@/lib/data';
import type { Document, User } from '@/lib/types';
import { format } from 'date-fns';

interface AppContextType {
  documents: Document[];
  user: User;
  addDocument: (newDocument: Omit<Document, 'id' | 'uploadDate'>) => void;
  deleteDocument: (documentId: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [user] = useState<User>(initialUser);

  const addDocument = useCallback((newDocument: Omit<Document, 'id' | 'uploadDate'>) => {
    setDocuments((prevDocuments) => [
      ...prevDocuments,
      {
        ...newDocument,
        id: (prevDocuments.length + 2).toString(),
        uploadDate: format(new Date(), 'yyyy-MM-dd'),
      },
    ]);
  }, []);

  const deleteDocument = useCallback((documentId: string) => {
    setDocuments((prevDocuments) =>
      prevDocuments.filter((doc) => doc.id !== documentId)
    );
  }, []);

  const value = { documents, user, addDocument, deleteDocument };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
