import MainLayout from '@/components/main-layout';
import ServiceCategories from '@/components/dashboard/service-categories';
import RecentDocuments from '@/components/dashboard/recent-documents';
import { UploadDialog } from '@/components/dashboard/upload-dialog';
import { serviceCategories } from '@/lib/data';

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
        <div className="flex flex-col items-start justify-between space-y-2 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <div className="flex items-center space-x-2">
            <UploadDialog />
          </div>
        </div>

        <ServiceCategories categories={serviceCategories} />

        <RecentDocuments />
      </div>
    </MainLayout>
  );
}
