'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { type ServiceCategory } from '@/lib/types';
import { AISuggestionDialog } from './ai-suggestion-dialog';
import { motion } from 'framer-motion';
import { School, HeartPulse, Train, Landmark } from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  School,
  HeartPulse,
  Train,
  Landmark,
};


export default function ServiceCategories({ categories }: { categories: ServiceCategory[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleCardClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setDialogOpen(true);
  };

  return (
    <>
      <div>
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Services</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const IconComponent = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary"
                  onClick={() => handleCardClick(category.name)}
                >
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                    </div>
                    <CardTitle>{category.name}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
      {selectedCategory && (
        <AISuggestionDialog
          categoryName={selectedCategory}
          isOpen={isDialogOpen}
          onOpenChange={setDialogOpen}
        />
      )}
    </>
  );
}
