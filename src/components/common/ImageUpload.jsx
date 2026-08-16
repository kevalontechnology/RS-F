import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import Button from './Button';

const ImageUpload = ({
  value,
  onChange,
  label = "Product Image",
  maxSizeMB = 2,
  error
}) => {
  const [preview, setPreview] = useState(value || '');
  const [fileError, setFileError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) return;

    // Check size limit
    if (file.size > maxSizeMB * 1024 * 1024) {
      setFileError(`File size exceeds limit (${maxSizeMB}MB max).`);
      return;
    }

    // Check type
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      setFileError('Invalid file format. Please upload JPG, PNG, or WebP.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      if (onChange) onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview('');
    setFileError('');
    if (onChange) onChange('');
  };

  return (
    <div className="flex flex-col gap-1 w-full text-left">
      {label && <label className="text-xs font-semibold text-slate-700">{label}</label>}

      {preview ? (
        <div className="relative w-32 h-32 border border-slate-300 rounded overflow-hidden group bg-slate-50">
          <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full shadow hover:bg-rose-700 transition-colors"
            title="Remove image"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-slate-300 rounded bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors p-3">
          <Upload className="w-6 h-6 text-slate-400 mb-1" />
          <span className="text-2xs font-semibold text-slate-600">Click or drag image to upload</span>
          <span className="text-3xs text-slate-400 mt-0.5">JPG, PNG, WebP (Max {maxSizeMB}MB)</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}

      {(fileError || error) && (
        <span className="text-2xs text-rose-600 font-medium">{fileError || error}</span>
      )}
    </div>
  );
};

export default ImageUpload;
