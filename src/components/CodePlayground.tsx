/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FileText, 
  Download, 
  FileCode, 
  Play, 
  Save, 
  Undo2,
  CheckCircle,
  FileCheck
} from 'lucide-react';
import JSZip from 'jszip';

interface CodePlaygroundProps {
  files: {
    'app/index.html': string;
    'app/manifest.json': string;
    'app/service-worker.js': string;
    'app/logo.svg': string;
    'website/index.html': string;
    'website/logo.svg': string;
    'README.md': string;
    'DEPLOYMENT_GUIDE.md': string;
  };
  onUpdateFile: (fileName: string, content: string) => void;
  appName: string;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({
  files,
  onUpdateFile,
  appName
}) => {
  const [selectedFile, setSelectedFile] = useState<keyof typeof files>('app/index.html');
  const [editorContent, setEditorContent] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');

  // Load active file code when selected
  useEffect(() => {
    setEditorContent(files[selectedFile] || '');
    setSaveStatus('idle');
  }, [selectedFile, files]);

  const handleSave = () => {
    onUpdateFile(selectedFile, editorContent);
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleResetFile = () => {
    setEditorContent(files[selectedFile] || '');
  };

  // ZIP Downloader Routine
  const handleDownloadZip = async () => {
    try {
      const zip = new JSZip();

      // Add directories
      Object.entries(files).forEach(([filePath, content]) => {
        // filePath e.g. "app/index.html" or "README.md"
        zip.file(filePath, content as string);
      });

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${appName.toLowerCase().replace(/\s+/g, '_')}_workspace.zip`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('ZIP generation failed:', err);
      alert('Failed to pack project files as ZIP. Please attempt manually.');
    }
  };

  // Split lines for line numbers
  const linesCount = editorContent ? editorContent.split('\n').length : 1;
  const lineNumbers = Array.from({ length: linesCount }, (_, i) => i + 1);

  // Shorthand icon getters
  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.html')) return <FileCode className="w-4 h-4 text-orange-500" />;
    if (fileName.endsWith('.json')) return <FileCode className="w-4 h-4 text-yellow-500" />;
    if (fileName.endsWith('.js')) return <FileCode className="w-4 h-4 text-blue-500" />;
    if (fileName.endsWith('.svg')) return <FileCheck className="w-4 h-4 text-teal-500" />;
    return <FileText className="w-4 h-4 text-slate-500" />;
  };

  return (
    <div className="flex-grow flex h-full bg-slate-900 text-slate-300 font-sans select-none overflow-hidden border-r border-slate-950">
      
      {/* 1. Static Repository Tree Sidebar */}
      <div className="w-64 border-r border-slate-950 flex flex-col h-full bg-slate-950 flex-shrink-0">
        <div className="p-4 border-b border-slate-900 flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Repository Files</span>
          <button
            onClick={handleDownloadZip}
            className="flex items-center space-x-1 px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-[10px] font-bold cursor-pointer transition shadow-sm"
            title="Download Workspace ZIP"
          >
            <Download className="w-3 h-3" />
            <span>ZIP Bag</span>
          </button>
        </div>

        {/* Directory Explorer Nodes */}
        <div className="flex-grow overflow-y-auto p-2 space-y-4">
          {/* App Files Tree */}
          <div>
            <div className="flex items-center space-x-1.5 px-2 py-1 text-xs font-bold text-slate-400">
              <Folder className="w-3.5 h-3.5 text-blue-400 fill-current" />
              <span>/app</span>
            </div>
            <div className="space-y-0.5 pl-4 mt-1">
              {(['app/index.html', 'app/manifest.json', 'app/service-worker.js', 'app/logo.svg'] as const).map(path => {
                const label = path.split('/')[1];
                return (
                  <button
                    key={path}
                    onClick={() => setSelectedFile(path)}
                    className={`w-full px-2.5 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold cursor-pointer transition ${
                      selectedFile === path
                        ? 'bg-blue-600/20 text-white border-l-2 border-blue-500'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    {getFileIcon(path)}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Website Files Tree */}
          <div>
            <div className="flex items-center space-x-1.5 px-2 py-1 text-xs font-bold text-slate-400">
              <Folder className="w-3.5 h-3.5 text-orange-400 fill-current" />
              <span>/website</span>
            </div>
            <div className="space-y-0.5 pl-4 mt-1">
              {(['website/index.html', 'website/logo.svg'] as const).map(path => {
                const label = path.split('/')[1];
                return (
                  <button
                    key={path}
                    onClick={() => setSelectedFile(path)}
                    className={`w-full px-2.5 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold cursor-pointer transition ${
                      selectedFile === path
                        ? 'bg-blue-600/20 text-white border-l-2 border-blue-500'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    {getFileIcon(path)}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Docs Files Node */}
          <div>
            <div className="flex items-center space-x-1.5 px-2 py-1 text-xs font-bold text-slate-400">
              <Folder className="w-3.5 h-3.5 text-slate-400 fill-current" />
              <span>/docs</span>
            </div>
            <div className="space-y-0.5 pl-4 mt-1">
              {(['README.md', 'DEPLOYMENT_GUIDE.md'] as const).map(path => {
                return (
                  <button
                    key={path}
                    onClick={() => setSelectedFile(path)}
                    className={`w-full px-2.5 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold cursor-pointer transition ${
                      selectedFile === path
                        ? 'bg-blue-600/20 text-white border-l-2 border-blue-500'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    {getFileIcon(path)}
                    <span>{path}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Workspace details footer */}
        <div className="p-3 bg-slate-900/65 border-t border-slate-950 text-[10px] text-slate-500 leading-tight">
          PWA Standard Framework &middot; Active Caching Enabled
        </div>
      </div>

      {/* 2. Visual Code Edit Panel */}
      <div className="flex-grow flex flex-col h-full bg-slate-900">
        {/* Editor tab actions */}
        <div className="h-12 bg-slate-950 px-5 flex items-center justify-between border-b border-slate-950">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-1 rounded border border-slate-700 select-all">
              {selectedFile}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleResetFile}
              className="px-2.5 h-8 border border-slate-800 hover:bg-slate-900 text-[11px] font-bold rounded-lg cursor-pointer transition flex items-center space-x-1 text-slate-400 hover:text-slate-200"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Restore Default</span>
            </button>

            <button
              onClick={handleSave}
              className={`px-3.5 h-8 rounded-lg cursor-pointer text-[11px] font-extrabold transition flex items-center space-x-1 ${
                saveStatus === 'saved'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
              }`}
            >
              {saveStatus === 'saved' ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Interactive Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Update & Save</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Text Area layout combining Numbers and input field */}
        <div className="flex-grow flex items-start overflow-hidden relative">
          
          {/* Numbers rail */}
          <div className="w-12 bg-slate-950/40 select-none py-4 text-right pr-3.5 font-mono text-[10px] text-slate-600 leading-7 overflow-hidden">
            {lineNumbers.map(n => (
              <div key={n}>{n}</div>
            ))}
          </div>

          {/* Editable text container */}
          <div className="flex-grow h-full relative">
            <textarea
              value={editorContent}
              onChange={e => setEditorContent(e.target.value)}
              className="absolute inset-0 w-full h-full bg-transparent font-mono text-xs text-slate-100 p-4 leading-7 focus:outline-none resize-none overflow-auto select-text selection:bg-blue-500/20"
              spellCheck={false}
              placeholder="Load code details..."
            />
          </div>
        </div>
      </div>

    </div>
  );
};
