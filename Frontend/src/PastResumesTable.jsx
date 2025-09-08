import React, { useEffect, useState } from 'react';
import axios from 'axios';

const  PastResumesTable = ({ onSelectResume }) =>{
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    axios.get('/api/resumes').then(res => setResumes(res.data));
  }, []);

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Uploaded At</th>
          <th>Email</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        {resumes.map((resume) => (
          <tr key={resume.id}>
            <td>{resume.name}</td>
            <td>{new Date(resume.uploaded_at).toLocaleString()}</td>
            <td>{resume.email}</td>
            <td>
              <button onClick={() => onSelectResume(resume.id)}>Details</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default PastResumesTable