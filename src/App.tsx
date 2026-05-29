/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { PreviewStudio } from './components/PreviewStudio';
import { CodePlayground } from './components/CodePlayground';
import { MarkdownDoc } from './components/MarkdownDoc';
import { presetTemplates } from './templates';
import { ProjectMetadata, GeneratedProject } from './types';
import { 
  Terminal, 
  HelpCircle, 
  Code2, 
  Eye, 
  BookOpen, 
  AlertCircle,
  XCircle,
  PlayCircle,
  Sparkles,
  GitBranch
} from 'lucide-react';

const LOADING_TICKERS = [
  'Reading your app specifications & intent...',
  'Configuring high-contrast color palette presets...',
  'Generating single-file responsive PWA template layout...',
  'Synthesizing interactive vanilla JavaScript state caches...',
  'Assembling circular progress counters & stats canvases...',
  'Coding complete bilingual translator tables...',
  'Drafting fully matching responsive marketing landing pages...',
  'Integrating manifests, vector icons, & caching service-workers...',
  'Polishing deployment tutorials & setup files...'
];

export default function App() {
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>('taskflow');
  const [metadata, setMetadata] = useState<ProjectMetadata>(presetTemplates.taskflow.metadata);
  
  // Storage dictionary file contents
  const [files, setFiles] = useState<GeneratedProject['files']>(presetTemplates.taskflow.files);
  
  // Workspace Layout State Manager
  const [activeStudioTab, setActiveStudioTab] = useState<'preview' | 'code' | 'docs'>('preview');
  const [activePreviewTab, setActivePreviewTab] = useState<'app' | 'website'>('app');

  // Generator statuses
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState<number>(0);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Rotate loading text tickers
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      setLoadingTextIndex(0);
      interval = setInterval(() => {
        setLoadingTextIndex(prev => (prev + 1) % LOADING_TICKERS.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Preset loading handler
  const handleSelectPreset = (key: string) => {
    if (presetTemplates[key]) {
      setSelectedPresetKey(key);
      setMetadata(presetTemplates[key].metadata);
      setFiles(presetTemplates[key].files);
      setGenerationError(null);
    }
  };

  // Direct manual code modification injector
  const handleUpdateFile = (fileName: string, content: string) => {
    setFiles(prev => ({
      ...prev,
      [fileName]: content
    }));
  };

  // LLM generation bridge orchestrator
  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setGenerationError(null);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(metadata)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server returned error status: ${response.status}`);
      }

      const payload = await response.json();
      
      // Update internal workspace database files
      setFiles({
        'app/index.html': payload.appHtml,
        'app/manifest.json': payload.manifestJson,
        'app/service-worker.js': payload.serviceWorkerJs,
        'app/logo.svg': payload.appLogoSvg,
        'website/index.html': payload.websiteHtml,
        'website/logo.svg': payload.websiteLogoSvg,
        'README.md': payload.readmeMd,
        'DEPLOYMENT_GUIDE.md': payload.deploymentGuideMd
      });

      // Swap viewports to preview instantly so the user can play with their new PWA!
      setActiveStudioTab('preview');
      setSelectedPresetKey('custom'); // Flag custom compile

    } catch (err: any) {
      console.error('PWA Compile failed:', err);
      setGenerationError(err.message || 'Network loss or API Key failure. Please check credentials.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Doc combined text
  const combinedDocsText = `${files['README.md'] || ''}\n\n---\n\n${files['DEPLOYMENT_GUIDE.md'] || ''}`;

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      
      {/* 1. Global Header Status Panel - Matches Sleek Interface theme */}
      <header className="h-16 px-6 md:px-10 flex items-center justify-between border-b border-slate-200 bg-white shadow-sm shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-100">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:gap-2">
            <span className="text-xl font-bold tracking-tight text-slate-800">PWA Studio</span>
            <span className="text-[10px] md:text-xs text-slate-400 font-medium md:border-l md:border-slate-200 md:pl-2">
              Building {metadata.appName || 'TaskFlow'} Workspace
            </span>
          </div>
        </div>

        {/* Global indicators - Sleek offline / build badges */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            Available Offline
          </div>
          <div className="flex items-center space-x-1.5 py-1 px-3 bg-slate-100 border border-slate-200 rounded-full text-slate-600 text-[11px] font-medium">
            <GitBranch className="w-3.5 h-3.5 text-blue-600" />
            <span>Target: GitHub Pages ready</span>
          </div>
        </div>
      </header>

      {/* 2. Main split interactive frame panels */}
      <div className="flex-grow flex items-stretch h-full overflow-hidden relative">
        
        {/* Left Side: Parameters Forms configurations */}
        <Sidebar
          metadata={metadata}
          onChange={setMetadata}
          onGenerateAI={handleGenerateAI}
          isGenerating={isGenerating}
          onSelectPreset={handleSelectPreset}
          selectedPresetKey={selectedPresetKey}
        />

        {/* Right Side: Active Workspace View canvas */}
        <div className="flex-grow flex flex-col h-full bg-slate-50 overflow-hidden">
          
          {/* Workspace Tabs controller - Styled with sleek rounded-full pills & shadows */}
          <div className="h-14 bg-slate-100/50 border-b border-slate-200 flex items-center px-6 justify-between flex-shrink-0">
            <div className="flex items-center space-x-2 text-slate-600 font-semibold text-xs bg-slate-200/50 p-1 rounded-xl">
              <button
                onClick={() => setActiveStudioTab('preview')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg cursor-pointer transition text-xs font-semibold ${
                  activeStudioTab === 'preview'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                    : 'hover:text-slate-900 hover:bg-slate-200/45'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>Dual Live Previews</span>
              </button>

              <button
                onClick={() => setActiveStudioTab('code')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg cursor-pointer transition text-xs font-semibold ${
                  activeStudioTab === 'code'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                    : 'hover:text-slate-900 hover:bg-slate-200/45'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>Source Code Playground</span>
              </button>

              <button
                onClick={() => setActiveStudioTab('docs')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg cursor-pointer transition text-xs font-semibold ${
                  activeStudioTab === 'docs'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                    : 'hover:text-slate-900 hover:bg-slate-200/45'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Deployment Guides</span>
              </button>
            </div>
            
            <div className="hidden lg:flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sleek Mode Active</span>
              <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></div>
            </div>
          </div>

          {/* Core Content Layout switcher */}
          <div className="flex-grow overflow-hidden relative">
            {activeStudioTab === 'preview' && (
              <PreviewStudio
                appHtml={files['app/index.html']}
                websiteHtml={files['website/index.html']}
                appName={metadata.appName}
                activePreviewTab={activePreviewTab}
                setActivePreviewTab={setActivePreviewTab}
              />
            )}

            {activeStudioTab === 'code' && (
              <CodePlayground
                files={files}
                onUpdateFile={handleUpdateFile}
                appName={metadata.appName}
              />
            )}

            {activeStudioTab === 'docs' && (
              <MarkdownDoc markdownContent={combinedDocsText} />
            )}
          </div>
        </div>

        {/* 3. Immersive Interactive Generation Overlay Spinner */}
        {isGenerating && (
          <div className="absolute inset-0 bg-slate-950/95 z-55 flex flex-col items-center justify-center text-center p-6 animate-fadeIn">
            <div className="max-w-md space-y-6">
              {/* Spinner vector */}
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <span className="absolute inset-0 border-4 border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin"></span>
                <span className="absolute inset-2 border-4 border-emerald-600/10 border-t-emerald-400 rounded-full animate-spin animate-reverse"></span>
                <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black text-white tracking-wider uppercase">Generating Workspace Code</h3>
                <p className="text-xs text-indigo-400 font-mono tracking-wide bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-600/20 max-w-sm mx-auto">
                  {LOADING_TICKERS[loadingTextIndex]}
                </p>
              </div>

              <div className="text-[10px] text-slate-500 leading-normal max-w-xs mx-auto">
                Gemini AI compiles service workers, translation dictionary trees, stats graphs, and offline sync engines flawlessly based on specifications.
              </div>
            </div>
          </div>
        )}

        {/* 4. Error Diagnostics Floating Banner */}
        {generationError && (
          <div className="absolute bottom-6 right-6 max-w-md bg-white border border-rose-200 p-5 rounded-2xl shadow-2xl z-50 flex items-start space-x-3.5 animate-slideIn">
            <div className="p-2 bg-rose-50 border border-rose-200 rounded-xl text-rose-500">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-900">Compile Error</h4>
              <p className="text-[11px] text-slate-500 leading-normal">{generationError}</p>
              
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
                <span>Check: Settings &gt; Secrets</span>
                <button
                  onClick={() => setGenerationError(null)}
                  className="text-indigo-600 hover:underline cursor-pointer"
                >
                  Dismiss Indicator
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
