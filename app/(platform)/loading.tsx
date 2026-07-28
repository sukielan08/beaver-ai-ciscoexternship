import { SkeletonLoader } from "@/components/ui/SkeletonLoader";

export default function PlatformLoading() {
  return (
    <div className="space-y-6 p-1 animate-in fade-in duration-300">
      <div className="space-y-2">
        <SkeletonLoader className="h-3 w-28" />
        <SkeletonLoader className="h-8 w-64" />
        <SkeletonLoader className="h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonLoader key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
      <div className="grid lg:grid-cols-5 gap-4">
        <SkeletonLoader className="lg:col-span-3 h-72 rounded-2xl" />
        <SkeletonLoader className="lg:col-span-2 h-72 rounded-2xl" />
      </div>
    </div>
  );
}
