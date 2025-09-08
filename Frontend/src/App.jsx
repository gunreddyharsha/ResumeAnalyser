import React, { useState } from 'react';
import ResumeUploader from './ResumeUploader';
import PastResumesTable from './PastResumesTable';
import ResumeDetails from './ResumeDetails';

 function App() {
  const [tab, setTab] = useState('upload');
  const [selectedResumeId, setSelectedResumeId] = useState(null);
  const [latestAnalysis, setLatestAnalysis] = useState(null);

  return (
    <div>
      <nav>
        <button onClick={() => setTab('upload')}>Resume Analysis</button>
        <button onClick={() => setTab('history')}>Historical Viewer</button>
      </nav>
      {tab === 'upload' && (
        <>
          <ResumeUploader onUploadComplete={setLatestAnalysis} />
          {latestAnalysis && (
            <div>
              <h2>AI Analysis</h2>
              <pre>{JSON.stringify(latestAnalysis, null, 2)}</pre>
            </div>
          )}
        </>
      )}
      {tab === 'history' && (
        <>
          <PastResumesTable onSelectResume={setSelectedResumeId} />
          {selectedResumeId && (
            <ResumeDetails resumeId={selectedResumeId} onClose={() => setSelectedResumeId(null)} />
          )}
        </>
      )}
    </div>
  );
}
export default App
