import type { User, Document, ServiceCategory } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { School, HeartPulse, Train, Landmark } from 'lucide-react';

export const user: User = {
  name: 'Citizen User',
  email: 'user@example.com',
  avatarUrl: PlaceHolderImages.find((p) => p.id === 'user-avatar')?.imageUrl ?? '',
  aadhaarNumber: 'XXXX-XXXX-1234',
};

export const initialDocuments: Document[] = [
  { id: '1', name: '10th Marksheet', category: 'Education', fileName: '10th_marksheet.pdf', uploadDate: '2023-05-15' },
  { id: '2', name: 'PAN Card', category: 'Identity', fileName: 'pan_card.pdf', uploadDate: '2023-02-20' },
  { id: '3', name: 'Passport', category: 'Identity', fileName: 'passport_scan.pdf', uploadDate: '2022-11-30' },
  { id: '4', name: 'Vaccination Certificate', category: 'Health', fileName: 'covid_cert.pdf', uploadDate: '2023-08-01' },
  { id: '5', name: 'Aadhaar Card', category: 'Identity', fileName: 'aadhaar_card.pdf', uploadDate: '2022-01-10' },
  { id: '6', name: "Bachelor's Degree", category: 'Education', fileName: 'bachelors_degree.pdf', uploadDate: '2023-09-01' },
];

export const serviceCategories: ServiceCategory[] = [
  { id: '1', name: 'Education', description: 'Apply for schools, colleges, and scholarships.', icon: School },
  { id: '2', name: 'Healthcare', description: 'Access medical records and health services.', icon: HeartPulse },
  { id: '3', name: 'Railroads', description: 'Book tickets and manage travel documents.', icon: Train },
  { id: '4', name: 'Other Services', description: 'Access various other citizen services.', icon: Landmark },
];
