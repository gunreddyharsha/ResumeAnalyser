import React, { useState } from 'react';
import axios from 'axios';

const ResumeUploader=({ onUploadComplete }) =>{
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }
    setError('');
    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);
    console.log(formData,file)
    try {
      const res = await axios.post('/api/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onUploadComplete(res.data);
    } catch (err) {
      setError('Upload failed. Please try a different PDF.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>{loading ? 'Uploading...' : 'Upload'}</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
export default ResumeUploader