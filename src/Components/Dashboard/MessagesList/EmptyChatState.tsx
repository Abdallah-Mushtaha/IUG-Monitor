import { AnimatedTitle } from "../../sharedComponents/AnimatedTitle";

interface EmptyChatStateProps {
  shouldAnimate: boolean;
}

export default function EmptyChatState({ shouldAnimate }: EmptyChatStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-12 px-4">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 animate-in fade-in zoom-in duration-500">
        <span className="text-3xl">💬</span>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2 animate-in fade-in slide-in-from-bottom-2 duration-700">
        ابدأ محادثة جديدة
      </h3>

      {shouldAnimate && (
        <div className="animate-in fade-in duration-1000">
          <AnimatedTitle
            text="يمكنك رفع ملفاتك أو طرح أسئلة حول مشروعك للحصول على تقييم أكاديمي بناء"
            highlightIndex={2}
            className="text-slate-500 max-w-md text-sm sm:text-base leading-relaxed font-medium"
          />
        </div>
      )}
    </div>
  );
}
