import { ShieldCheck } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 text-sidebar-foreground">
      <ShieldCheck className="h-7 w-7 text-sidebar-primary" />
      <span className="text-xl font-bold">DigiVault</span>
    </div>
  );
}
