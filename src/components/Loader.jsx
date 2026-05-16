import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex justify-center items-center h-64 w-full">
      <Loader2 className="h-12 w-12 animate-spin text-primary-500" />
    </div>
  );
}
