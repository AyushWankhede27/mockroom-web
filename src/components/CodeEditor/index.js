import Editor from '@monaco-editor/react';
import './index.css';

export default function CodeEditor({ value, onChange, language = 'javascript' }) {
  return (
    <div className="code-editor">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={(v) => onChange(v ?? '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          scrollBeyondLastLine: false,
          padding: { top: 14 },
          wordWrap: 'on',
          automaticLayout: true,
        }}
      />
    </div>
  );
}
