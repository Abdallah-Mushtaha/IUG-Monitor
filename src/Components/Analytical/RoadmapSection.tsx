interface RoadmapSectionProps {
  userName: string;
}

export const RoadmapSection = ({ userName }: RoadmapSectionProps) => {
  return (
    <div className="mt-8 bg-gradient-to-br from-gray-50 to-blue-50/30 border border-blue-100/50 rounded-3xl p-6 shadow-sm relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100/20 rounded-full blur-3xl" />

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
          <span className="text-white text-lg font-bold">⭐</span>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-md">
            خارطة الطريق لتوثيق مثالي
          </h3>
          <p className="text-[11px] text-gray-500 uppercase tracking-widest">
            Best Practice Workflow
          </p>
        </div>
      </div>

      <div className="space-y-6 relative">
        <div className="absolute right-[11px] top-2 bottom-2 w-0.5 bg-blue-100" />

        <div className="relative flex gap-4 items-start group">
          <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
            1
          </span>
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              التجهيز الفني للملف
            </h4>
            <p className="text-gray-500 text-[13px] leading-relaxed">
              تأكد من صياغة البحث بملف{" "}
              <span className="text-blue-600 font-medium">Word أو PDF</span> نصي
              (يمكنك سحب الملف وإفلاته مباشرة). لضمان أفضل نتائج، اجعل حجم الملف
              أقل من <span className="font-bold">5MB (أي حوالي 10 صفحات)</span>،
              ويفضل رفع كل فصل (مثل المقدمة أو المنهجية) في ملف مستقل.
            </p>
          </div>
        </div>

        <div className="relative flex gap-4 items-start group">
          <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
            2
          </span>
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              الرفع الذكي والتنظيم
            </h4>
            <p className="text-gray-500 text-[13px] leading-relaxed">
              قم برفع الملف واختر{" "}
              <span className="text-gray-900 font-medium">
                اسماً واضحاً للجلسة
              </span>{" "}
              (مثلاً: مراجعة فصل المنهجية - النسخة الأولى). هذا يساعدك على
              العودة لمسوداتك وتنظيم مراجعاتك لاحقاً بسهولة.
            </p>
          </div>
        </div>

        <div className="relative flex gap-4 items-start group">
          <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
            3
          </span>
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              توجيه التحليل (الدردشة)
            </h4>
            <p className="text-gray-500 text-[13px] leading-relaxed">
              لا تنتظر التحليل العام فقط؛ اطلب من المساعد تحديد نقاط معينة، مثل:{" "}
              <span className="text-blue-600 italic">
                "هل هناك فجوة في الدراسات السابقة؟"
              </span>{" "}
              أو{" "}
              <span className="text-blue-600 italic">
                "راجع سلامة الاقتباسات العلمية في هذا النص"
              </span>
              .
            </p>
          </div>
        </div>

        <div className="relative flex gap-4 items-start group">
          <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
            4
          </span>
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              تطبيق التوصيات الإجرائية
            </h4>
            <p className="text-gray-500 text-[13px] leading-relaxed">
              راجع التقارير الصادرة وطبق التعديلات المقترحة على مسودتك. تذكر أن
              النظام يحاكي{" "}
              <span className="text-gray-900 font-medium">
                مراجعة الأقران (Peer Review)
              </span>
              ، مما يرفع من جودة عملك قبل النشر الفعلي.
            </p>
          </div>
        </div>

        <div className="relative flex gap-4 items-start group">
          <span className="relative z-10 flex-shrink-0 w-6 h-6 bg-white border-2 border-blue-600 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
            5
          </span>
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              المطابقة النهائية للمراجع
            </h4>
            <p className="text-gray-500 text-[13px] leading-relaxed">
              بعد التحسين، تأكد يدوياً من دقة الروابط العلمية والمصادر. نحن نضمن{" "}
              <span className="text-green-600 font-medium">خصوصية بياناتك</span>{" "}
              التامة طوال هذه الرحلة لضمان أمان فكرتك البحثية.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-dashed border-gray-200">
        <div className="flex items-start gap-2 text-amber-700 bg-amber-50/60 p-3 rounded-xl border border-amber-100/50">
          <span className="text-sm">⚠️</span>
          <p className="text-[11px] leading-relaxed font-medium">
            <span className="font-bold">تنويه:</span> كافة الملاحظات والتقييمات
            مبنية على{" "}
            <span className="underline decoration-amber-300">
              تحليل الذكاء الاصطناعي (AI)
            </span>
            . هي نتائج استرشادية لمساعدتك، ويرجى مراجعتها وتطبيقها بما يتوافق مع
            المعايير الأكاديمية.
          </p>
        </div>
      </div>
    </div>
  );
};
