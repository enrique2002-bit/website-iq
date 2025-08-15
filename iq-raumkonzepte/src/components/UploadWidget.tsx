import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const UploadWidget = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const onSubmit = async (data: any) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    // TODO: Implement upload to Cloudinary/S3 and update progress
    // Example: await uploadFile(formData, setUploadProgress);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  return (
    <div className="upload-widget">
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="file"
          accept=".step,.dxf,.dwg,.pdf,.zip"
          onChange={onFileChange}
          {...register('file', { required: true })}
        />
        {errors.file && <span>This field is required</span>}
        <button type="submit">Upload</button>
      </form>
      {uploadProgress > 0 && (
        <div className="progress">
          <div className="progress-bar" style={{ width: `${uploadProgress}%` }}>
            {uploadProgress}%
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadWidget;