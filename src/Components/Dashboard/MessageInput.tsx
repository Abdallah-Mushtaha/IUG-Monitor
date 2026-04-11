import { Send, Upload, Square, FileUp } from "lucide-react";
import { useRef, useEffect, useCallback } from "react";
import { useDropzone } from "react-dropzone";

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
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [inputValue]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0 && !isLoading) {
        onFileUpload(acceptedFiles[0]);
      }
    },
    [onFileUpload, isLoading],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "application/msword": [".doc"],
    },
    disabled: isLoading,
  });

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage(e as any);
    }
  };

  return (
    <div className="w-full bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <form
          {...getRootProps()}
          onSubmit={onSendMessage}
          className={`relative flex flex-col rounded-2xl p-2 transition-all duration-300 shadow-sm border-2 ${
            isDragActive
              ? "bg-blue-50 border-blue-400 ring-4 ring-blue-100 scale-[1.01]"
              : "bg-gray-50 border-transparent focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
          }`}
        >
          {isDragActive && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-blue-600/10 backdrop-blur-[2px] rounded-2xl pointer-events-none border-2 border-dashed border-blue-500">
              <FileUp className="w-10 h-10 text-blue-600 mb-2 animate-bounce" />
              <p className="text-blue-700 font-bold text-lg">
                أفلت الملف هنا للتحليل الفوري
              </p>
            </div>
          )}
          <input {...getInputProps()} />
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="أرسل رسالة..."
            disabled={isLoading && !inputValue}
            autoFocus={false}
            dir="rtl"
            className="w-full bg-transparent border-none py-3 px-4 text-gray-700 placeholder-gray-400 text-sm sm:text-base resize-none overflow-y-auto min-h-[48px] focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none "
          />
          <div className="flex items-center justify-between mt-1 px-2 pb-1">
            <div className="flex items-center">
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
                disabled={isLoading}
                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="رفع ملف"
              >
                <Upload className="w-5 h-5" />
              </button>
            </div>

            <button
              type="submit"
              disabled={!isLoading && !inputValue.trim()}
              className={`flex items-center justify-center p-2.5 rounded-xl transition-all active:scale-95 shadow-sm ${
                isLoading
                  ? "bg-red-500 hover:bg-red-600 text-white cursor-pointer"
                  : "bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-200 disabled:text-gray-400"
              }`}
            >
              {isLoading ? (
                <Square className="w-5 h-5 fill-current" />
              ) : (
                <Send className="w-5 h-5 rtl:rotate-180" />
              )}
            </button>
          </div>
        </form>

        <div className="flex items-center gap-2 mt-3 px-4 justify-center">
          <p className="text-[10px] sm:text-xs text-gray-400 font-light">
            استخدم{" "}
            <kbd className="font-sans px-1 bg-gray-100 rounded">
              Shift + Enter
            </kbd>{" "}
            لسطر جديد، أو اسحب ملفك وأفلته هنا
          </p>
        </div>
      </div>
    </div>
  );
}
