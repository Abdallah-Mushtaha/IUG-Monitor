export function NavItemSkeleton() {
  return (
    <div className="p-4 border-b border-gray-200 animate-pulse flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
      <div className="h-4 bg-gray-200 rounded-md w-32"></div>
    </div>
  );
}
