import type { LucideIcon } from "lucide-react";

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const Benefits = ({ benefits }: { benefits: Benefit[] }) => (
  <div className="mt-24 bg-blue-50 rounded-2xl p-6 md:p-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">
      لماذا تختار IUG Research Monitor؟
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {benefits.map((benefit, idx) => {
        const Icon = benefit.icon;
        return (
          <div key={idx} className="flex gap-4">
            <Icon className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-sm md:text-base">
                {benefit.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
