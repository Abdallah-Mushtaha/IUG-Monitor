export default function LoadingDots() {
  return (
    <div className="flex justify-end">
      <div className="bg-gray-100 text-gray-900 px-4 py-3 rounded-lg rounded-br-none">
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  );
}
