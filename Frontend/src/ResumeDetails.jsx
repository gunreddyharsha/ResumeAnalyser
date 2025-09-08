import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ResumeDetails=({ resumeId, onClose }) =>{
  const [resume, setResume] = useState(null);

  useEffect(() => {
    axios.get(`/api/resumes/${resumeId}`).then(res => setResume(res.data));
  }, [resumeId]);

  if (!resume) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={onClose}>Close</button>
      <h2>{resume.name}</h2>
      <p><b>Email:</b> {resume.email}</p>
      <p><b>Phone:</b> {resume.phone}</p>
      {/* Render more fields as needed */}
      <pre>{JSON.stringify(resume, null, 2)}</pre>
    </div>
  );
}
export default ResumeDetails