/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, HelpCircle, ArrowRight } from 'lucide-react';

interface MarkdownDocProps {
  markdownContent: string;
}

export const MarkdownDoc: React.FC<MarkdownDocProps> = ({ markdownContent }) => {
  if (!markdownContent) {
    return (
      <div className="p-8 text-center text-slate-400 text-xs italic">
        No documentation loaded. Build or select a template to load manuals.
      </div>
    );
  }

  // A very lightweight and reliable static React text parser for basic layouts
  const parseMarkdownLines = (content: string) => {
    const lines = content.split('\n');
    let inCodeBlock = false;
    let codeBlockLines: string[] = [];

    return lines.map((line, index) => {
      // Toggle Code Blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const blockContent = codeBlockLines.join('\n');
          codeBlockLines = [];
          return (
            <pre key={index} className="my-3.5 p-4 bg-slate-900 border border-slate-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto select-all leading-relaxed shadow-inner">
              <code>{blockContent}</code>
            </pre>
          );
        } else {
          inCodeBlock = true;
          return null;
        }
      }

      if (inCodeBlock) {
        codeBlockLines.push(line);
        return null;
      }

      const trimmed = line.trim();

      // Heading 1
      if (line.startsWith('# ')) {
        return (
          <h1 key={index} className="text-2xl font-black text-slate-900 tracking-tight border-b border-slate-200 pb-2 mt-8 mb-4">
            {line.substring(2)}
          </h1>
        );
      }

      // Heading 2
      if (line.startsWith('## ')) {
        return (
          <h2 key={index} className="text-lg font-bold text-slate-805 tracking-tight mt-6 mb-3 flex items-center space-x-1">
            <span className="w-1.5 h-4 bg-blue-600 rounded mt-0.5 mr-2"></span>
            <span>{line.substring(3)}</span>
          </h2>
        );
      }

      // Heading 3
      if (line.startsWith('### ')) {
        return (
          <h3 key={index} className="text-base font-bold text-indigo-900 tracking-tight mt-5 mb-2">
            {line.substring(4)}
          </h3>
        );
      }

      // Bullet points
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const text = trimmed.substring(2);
        return (
          <li key={index} className="text-xs text-slate-600 leading-relaxed ml-4 my-1.5 list-disc font-medium">
            {text}
          </li>
        );
      }

      // Numbered Lists
      if (/^\d+\.\s/.test(trimmed)) {
        const text = trimmed.replace(/^\d+\.\s/, '');
        return (
          <li key={index} className="text-xs text-slate-650 leading-relaxed ml-4 my-1.5 list-decimal font-medium">
            {text}
          </li>
        );
      }

      // Empty Lines
      if (!trimmed) {
        return <div key={index} className="h-2" />;
      }

      // Inline code highlights or standard paragraphs
      return (
        <p key={index} className="text-xs text-slate-600 leading-relaxed my-2 font-medium">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="flex-grow h-full bg-white overflow-y-auto p-8 select-text">
      <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center space-x-2.5 mb-6 border-b border-indigo-100 pb-4">
          <div className="p-2 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-xl">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Project Guide Explorer</h2>
            <p className="text-[10px] text-slate-500">Live generated manuals and host walkthroughs</p>
          </div>
        </div>

        <div className="space-y-1">
          {parseMarkdownLines(markdownContent)}
        </div>
      </div>
    </div>
  );
};
