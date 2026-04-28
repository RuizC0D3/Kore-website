const Skeleton = ({ className }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 rounded ${className}`}
    />
  )
}

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-4">
      <Skeleton className="aspect-square w-full mb-4" />
      <Skeleton className="h-5 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-10 w-10 rounded-full" />
      </div>
    </div>
  )
}

export const CategorySkeleton = () => {
  return (
    <div className="bg-gray-50 p-6 rounded-xl text-center border border-gray-100">
      <Skeleton className="w-8 h-8 mx-auto mb-3" />
      <Skeleton className="h-5 w-24 mx-auto" />
    </div>
  )
}

export default Skeleton
