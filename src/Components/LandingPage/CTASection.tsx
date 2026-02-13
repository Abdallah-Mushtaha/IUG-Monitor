import { Link } from "react-router-dom";

export const CTASection = () => (
  <section className="bg-blue-600 text-white py-16">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        هل أنت مستعد لرفع مستوى بحثك؟
      </h2>
      <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
        انضم إلى الطلاب في جامعة الإسلامية بغزة في تحويل بحثهم بمساعدة الذكاء
        الاصطناعي الذكية.
      </p>
      <Link to="/signup">
        <button className="px-8 h-11 rounded-md bg-white text-blue-600 text-base font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2 mx-auto">
          ابدأ رحلتك
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </Link>
    </div>
  </section>
);
