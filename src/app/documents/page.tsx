import MainLayout from '@/components/main-layout';
import { DocumentsTable } from './components/documents-table';
import { UploadDialog } from '@/components/dashboard/upload-dialog';

export default function DocumentsPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
        <div className="flex flex-col items-start justify-between space-y-2 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-bold tracking-tight">All Documents</h1>
          <div className="flex items-center space-x-2">
            <UploadDialog />
          </div>
        </div>
        <DocumentsTable />
      </div>
    </MainLayout>
  );
}
