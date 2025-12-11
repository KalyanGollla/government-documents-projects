import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  aadhaarNumber: string;
};

export type Document = {
  id: string;
  name: string;
  category: 'Education' | 'Health' | 'Identity' | 'Other';
  fileName: string;
  uploadDate: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
};
