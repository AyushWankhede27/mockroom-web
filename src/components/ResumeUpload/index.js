import { useRef, useState } from 'react';
import Icon from '../Icon/index.js';
import './index.css';

export default function ResumeUpload({ file, onFile }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const pick = (f) => {
    if (f) onFile(f);
  };

  return (
    <div
      className={`upload${dragging ? ' is-drag' : ''}${file ? ' has-file' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files[0]); }}
    >
      {file ? (
        <div className="upload__file">
          <Icon name="file" size={20} />
          <div>
            <strong>{file.name}</strong>
            <span>Stored for this session. Resume-based questions are not connected yet.</span>
          </div>
          <button className="upload__remove" onClick={() => onFile(null)}>Remove</button>
        </div>
      ) : (
        <button className="upload__pick" type="button" onClick={() => inputRef.current?.click()}>
          <Icon name="upload" size={22} />
          <strong>Upload your resume</strong>
          <span>PDF or DOCX, up to 5 MB</span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        hidden
        onChange={(e) => pick(e.target.files[0])}
      />
    </div>
  );
}
