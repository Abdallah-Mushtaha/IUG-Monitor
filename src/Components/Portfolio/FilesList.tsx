import FileItem from "./FileItem";
import type { FileItemProps } from "./FileItem";
interface FilesListProps {
  files: FileItemProps[];
  onDeleteFile: (id: string) => void;
}

export default function FilesList({ files, onDeleteFile }: FilesListProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">الملفات المرفوعة</h2>
      </div>

      <div className="divide-y divide-gray-200">
        {files.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-gray-500">لم تقم برفع أي ملفات بعد</p>
          </div>
        ) : (
          files.map((file) => (
            <FileItem key={file.id} {...file} onDelete={onDeleteFile} />
          ))
        )}
      </div>
    </div>
  );
}
