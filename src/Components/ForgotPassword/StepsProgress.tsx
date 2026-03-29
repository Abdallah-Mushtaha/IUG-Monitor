interface Props {
  step: string;
}

export const StepsProgress = ({ step }: Props) => {
  const isCompleted = (num: number) => {
    if (num === 1) return true;
    if (num === 2) return ["reset", "success"].includes(step);
    return false;
  };

  const isLineActive = (num: number) => {
    if (num === 1) return ["reset", "success"].includes(step);
    return false;
  };

  return (
    <div className="flex items-center justify-center gap-2 mb-8 max-w-[240px] mx-auto">
      {[1, 2].map((num) => (
        <div key={num} className="flex flex-1 items-center last:flex-none">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold transition-all duration-300 ${
              isCompleted(num)
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            {num}
          </div>
          {num < 2 && (
            <div
              className={`flex-1 h-1 mx-3 rounded-full transition-all duration-500 ${
                isLineActive(num) ? "bg-blue-600" : "bg-gray-100"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};
