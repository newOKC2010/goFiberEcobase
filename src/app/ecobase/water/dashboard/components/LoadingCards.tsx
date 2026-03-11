interface LoadingCardsProps {
  count?: number;
}

export default function LoadingCards({ count = 6 }: LoadingCardsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center justify-center gap-3 min-h-[200px]">
          <div className="h-10 w-10 border-4 border-gray-200 border-t-teal-500 rounded-full animate-spin"></div>
          <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลกราฟ...</span>
        </div>
      ))}
    </div>
  );
}
