/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { 
  Laptop, 
  Smartphone, 
  ExternalLink, 
  RefreshCw, 
  Wifi, 
  ToggleLeft,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface PreviewStudioProps {
  appHtml: string;
  websiteHtml: string;
  appName: string;
  activePreviewTab: 'app' | 'website';
  setActivePreviewTab: (tab: 'app' | 'website') => void;
}

export const PreviewStudio: React.FC<PreviewStudioProps> = ({
  appHtml,
  websiteHtml,
  appName,
  activePreviewTab,
  setActivePreviewTab
}) => {

  // Monitor iframe triggers to transition between sheets seamlessly
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.action === 'triggerSwitchPreview') {
        setActivePreviewTab(event.data.tab);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [setActivePreviewTab]);

  // Inject helper script to translate relative URLs into single-page triggers
  const getPreparedHtml = (htmlContent: string, originType: 'app' | 'website') => {
    if (!htmlContent) return '';

    let patched = htmlContent;

    // Inject message bridge
    const bridgeScript = `
      <script>
        document.addEventListener('DOMContentLoaded', () => {
          // Intercept launches
          const anchors = document.querySelectorAll('a');
          anchors.forEach(a => {
            const href = a.getAttribute('href');
            if (href && (href.includes('../app/') || href.includes('app/index.html') || href === '../app/index.html')) {
              a.addEventListener('click', (e) => {
                e.preventDefault();
                window.parent.postMessage({ action: 'triggerSwitchPreview', tab: 'app' }, '*');
              });
            } else if (href && (href.includes('../website/') || href.includes('website/index.html') || href === '../website/index.html')) {
              a.addEventListener('click', (e) => {
                e.preventDefault();
                window.parent.postMessage({ action: 'triggerSwitchPreview', tab: 'website' }, '*');
              });
            }
          });
        });
      </script>
    `;

    // Insert just before closing body tag
    if (patched.includes('</body>')) {
      patched = patched.replace('</body>', `${bridgeScript}</body>`);
    } else {
      patched += bridgeScript;
    }

    return patched;
  };

  const appSrcDoc = getPreparedHtml(appHtml, 'app');
  const websiteSrcDoc = getPreparedHtml(websiteHtml, 'website');

  const reloadIframe = (id: string) => {
    const iframe = document.getElementById(id) as HTMLIFrameElement;
    if (iframe) {
      iframe.srcdoc = iframe.srcdoc; // Refresh
    }
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-slate-100 select-none overflow-hidden relative border-r border-slate-200">
      
      {/* Studio Header Panel */}
      <div className="px-5 h-16 bg-white border-b border-slate-200 flex items-center justify-between flex-shrink-0 shadow-sm">
        {/* Device View Controllers */}
        <div className="flex items-center space-x-1 border border-slate-200 p-1 bg-slate-50 rounded-xl font-bold text-xs text-slate-600">
          <button
            onClick={() => setActivePreviewTab('app')}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg cursor-pointer transition ${
              activePreviewTab === 'app'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>PWA Mobile App</span>
          </button>
          
          <button
            onClick={() => setActivePreviewTab('website')}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg cursor-pointer transition ${
              activePreviewTab === 'website'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Laptop className="w-4 h-4" />
            <span>Responsive Website</span>
          </button>
        </div>

        {/* Action Indicators */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 px-2 py-1 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-600 font-bold">
            <Wifi className="w-3.5 h-3.5 animate-pulse" />
            <span>Local Sync Active</span>
          </div>

          <button
            onClick={() => reloadIframe(activePreviewTab === 'app' ? 'app-preview-iframe' : 'website-preview-iframe')}
            className="p-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 cursor-pointer transition"
            title="Reload Preview Frame"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-grow p-6 flex items-center justify-center overflow-auto bg-slate-50 relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* View Mode Switching */}
        {activePreviewTab === 'app' ? (
          /* Mobile PWA Mockup Frame */
          <div className="relative w-full max-w-[340px] bg-slate-900 rounded-[50px] p-4.5 shadow-2xl border-4 border-slate-800 animate-scaleUp shrink-0">
            {/* Speaker Ear Notch */}
            <div className="absolute top-[28px] left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-900 rounded-full z-15 flex items-center justify-center border-b border-slate-800/20">
              <div className="w-12 h-1 bg-slate-800 rounded-full mr-3"></div>
              <div className="w-2.5 h-2.5 bg-slate-800 rounded-full"></div>
            </div>

            {/* Inner viewport container */}
            <div className="bg-white rounded-[36px] overflow-hidden aspect-[9/19] border border-slate-700/50 relative shadow-inner flex flex-col">
              {/* Fake Mobile Status Bar */}
              <div className="h-6 bg-white dark:bg-slate-950 px-6 flex items-center justify-between text-[10px] font-bold text-slate-400 select-none z-10 shrink-0 border-b border-slate-50 dark:border-slate-950/20">
                <span>9:41 AM</span>
                <div className="flex items-center space-x-1.5">
                  <Wifi className="w-3 h-3" />
                  <span className="text-[9px] bg-emerald-500 text-white rounded px-0.5 font-bold">LTE</span>
                  <div className="w-4 h-2.5 border border-slate-400 rounded-sm p-0.5 flex items-center">
                    <div className="h-full w-2/3 bg-slate-500 rounded-2xs"></div>
                  </div>
                </div>
              </div>

              {/* Core IFrame viewport rendering */}
              <div className="flex-grow bg-slate-50 relative">
                {appHtml ? (
                  <iframe
                    id="app-preview-iframe"
                    title="Live PWA Applet"
                    srcDoc={appSrcDoc}
                    className="w-full h-full border-0 shadow-inner bg-slate-50"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-400">
                    <p className="text-sm font-semibold">Initiating Code Viewport...</p>
                    <p className="text-xs text-slate-500 mt-1">Configuring structure variables</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Screen Reflect Bottom Line */}
            <div className="absolute -bottom-1 -left-1 -right-1 h-3.5 bg-gradient-to-t from-slate-900/10 to-transparent pointer-none"></div>
          </div>
        ) : (
          /* Responsive Website Dashboard Viewport */
          <div className="w-full max-w-4xl h-full flex flex-col bg-white border border-slate-200.5 rounded-2xl shadow-xl overflow-hidden animate-scaleUp">
            {/* Fake Desktop Browser Controls */}
            <div className="h-10 bg-slate-100 border-b border-slate-200/80 px-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-grow max-w-lg mx-6 flex items-center bg-white border border-slate-200 rounded-lg px-3 h-7.5 text-[10px] text-slate-500 font-mono shadow-sm select-all">
                <Lock className="w-3 h-3 text-emerald-500 mr-1.5" />
                https://{appName.toLowerCase().replace(/\s+/g, '')}.github.io/home/
              </div>
              <div className="w-12"></div>
            </div>

            {/* Core Desktop IFrame Viewport */}
            <div className="flex-grow bg-slate-50 relative">
              {websiteHtml ? (
                <iframe
                  id="website-preview-iframe"
                  title="Live Landing Page"
                  srcDoc={websiteSrcDoc}
                  className="w-full h-full border-0 bg-slate-50"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <p className="text-sm font-semibold">Initiating Website Viewport...</p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
