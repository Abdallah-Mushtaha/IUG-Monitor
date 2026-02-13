import { FileText, Download, Trash2, Eye } from "lucide-react";

export interface FileItemProps {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  version: number;
  feedback: string;
  onDelete: (id: string) => void;
}

export default function FileItem({
  id,
  name,
  uploadDate,
  size,
  version,
  feedback,
  onDelete,
}: FileItemProps) {
  return (
    <div className="p-6 hover:bg-gray-50 transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{name}</h3>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
              <span>📅 {uploadDate}</span>
              <span>💾 {size}</span>
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                الإصدار {version}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="p-2 hover:bg-gray-200 rounded-lg transition text-gray-600">
            <Eye className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition text-gray-600">
            <Download className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-2 hover:bg-red-100 rounded-lg transition text-red-600"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {feedback && (
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm font-semibold text-blue-900 mb-2">
            💬 التقييم الأكاديمي:
          </p>
          <p className="text-sm text-blue-800 leading-relaxed">{feedback}</p>
        </div>
      )}
    </div>
  );
}
