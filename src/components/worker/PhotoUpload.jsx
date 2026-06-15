import { useRef } from 'react';
import { Camera, CheckCircle, Upload, Clock } from 'lucide-react';
import Button from '../common/Button';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function PhotoUpload({ photo, history = [], isUploading, onUpload, onInvalidFile }) {
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      if (onInvalidFile) onInvalidFile('Rasm hajmi 5MB dan oshmasligi kerak');
      return;
    }
    onUpload(file);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Camera size={18} className="text-primary-600" />
          Bugungi rasm
        </h3>
        {photo && (
          <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
            <CheckCircle size={14} />
            Yuklangan
          </span>
        )}
      </div>

      {photo ? (
        <div className="relative rounded-xl overflow-hidden">
          <img src={photo.url} alt="Bugungi rasm" className="w-full h-40 object-cover" />
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center gap-2 cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-colors"
        >
          <Upload size={32} className="text-gray-400" />
          <p className="text-sm text-gray-500">Rasm yuklash uchun bosing</p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />

      <Button
        variant="secondary"
        size="sm"
        fullWidth
        className="mt-3"
        isLoading={isUploading}
        onClick={() => inputRef.current?.click()}
      >
        <Camera size={16} />
        {photo ? 'Rasmni almashtirish' : 'Rasm yuklash'}
      </Button>

      {history.length > 0 && (
        <div className="mt-6 border-t border-gray-100 pt-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">So‘nggi rasm yuklashlar</h4>
          <div className="space-y-3">
            {history.map((item) => (
              <div key={item._id} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden">
                  <img src={item.url} alt="Tarixiy rasm" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm text-gray-800">{new Date(item.date).toLocaleString()}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock size={12} /> {item.filename}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
