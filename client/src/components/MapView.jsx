import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { MapPin } from 'lucide-react';

const LeafletMap = lazy(() => import('./LeafletMap'));

export default function MapView({ networks }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[400px] bg-slate-800 animate-pulse rounded-lg flex items-center justify-center">
        <MapPin className="w-8 h-8 text-slate-600" />
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-[400px] bg-slate-800 animate-pulse rounded-lg flex items-center justify-center">
          <MapPin className="w-8 h-8 text-slate-600" />
        </div>
      }
    >
      <LeafletMap networks={networks} />
    </Suspense>
  );
}
