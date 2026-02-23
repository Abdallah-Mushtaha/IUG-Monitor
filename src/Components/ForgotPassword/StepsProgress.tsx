interface Props {
  step: string;
}

export const StepsProgress = ({ step }: Props) => {
  const isCompleted = (current: number) => {
    if (current === 1) return true;
    if (current === 2)
      return ["verification", "reset", "success"].includes(step);
    if (current === 3) return ["reset", "success"].includes(step);
    return false;
  };

  const isLineActive = (num: number) => {
    if (num === 1) return step !== "email";
    if (num === 2) return ["reset", "success"].includes(step);
    return false;
  };

  return (
    <div className="flex items-center justify-between mb-8">
      {[1, 2, 3].map((num) => (
        <div key={num} className="flex flex-1 items-center last:flex-none">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
              isCompleted(num)
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {num}
          </div>
          {num < 3 && (
            <div
              className={`flex-1 h-1 mx-2 ${isLineActive(num) ? "bg-blue-600" : "bg-gray-200"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
};
