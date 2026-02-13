import { Send, Upload } from "lucide-react";
import { useRef } from "react";

interface MessageInputProps {
  inputValue: string;
  isLoading: boolean;
  onInputChange: (value: string) => void;
  onSendMessage: (e: React.FormEvent) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function MessageInput({
  inputValue,
  isLoading,
  onInputChange,
  onSendMessage,
  onFileUpload,
}: MessageInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4 sm:p-6 lg:p-8">
      <form onSubmit={onSendMessage} className="flex gap-3">
        <label className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.doc"
            onChange={onFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleFileClick}
            className="p-2 sm:p-3 hover:bg-gray-100 rounded-lg transition text-gray-600 hover:text-blue-600"
            title="رفع ملف"
          >
            <Upload className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </label>

        <input
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="اطرح سؤالاً أو صف ما تريد من التحليل..."
          disabled={isLoading}
          className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500 text-sm sm:text-base"
        />

        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="p-2 sm:p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
          title="إرسال"
        >
          <Send className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </form>

      <p className="text-xs sm:text-sm text-gray-500 mt-3">
        ✓ يمكنك رفع ملفات PDF أو DOCX للتحليل الفوري
      </p>
    </div>
  );
}
