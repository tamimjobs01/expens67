/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProjectMetadata, AppFeature } from '../types';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Info, 
  Check, 
  FolderHeart,
  Palette,
  Flag,
  User,
  Settings
} from 'lucide-react';

interface SidebarProps {
  metadata: ProjectMetadata;
  onChange: (meta: ProjectMetadata) => void;
  onGenerateAI: () => void;
  isGenerating: boolean;
  onSelectPreset: (key: string) => void;
  selectedPresetKey: string;
}

const COLOR_PRESETS = [
  { label: 'Royal Blue', primary: '#3B82F6', secondary: '#10B981', accent: '#F59E0B' },
  { label: 'Emerald Green', primary: '#10B981', secondary: '#3B82F6', accent: '#EF4444' },
  { label: 'Vibrant Orange', primary: '#F97316', secondary: '#6366F1', accent: '#8B5CF6' },
  { label: 'Grape Purple', primary: '#8B5CF6', secondary: '#10B981', accent: '#EC4899' },
  { label: 'Carbon Crimson', primary: '#EF4444', secondary: '#14B8A6', accent: '#EAB308' }
];

const PREDEFINED_ICONS = [
  'CheckSquare', 'BarChart3', 'Globe', 'Database', 'Activity', 'ShieldCheck', 'Award', 'Flame', 'Droplet', 'Heart', 'MapPin', 'ShoppingBag', 'Calendar', 'BookOpen', 'Camera', 'Music'
];

export const Sidebar: React.FC<SidebarProps> = ({
  metadata,
  onChange,
  onGenerateAI,
  isGenerating,
  onSelectPreset,
  selectedPresetKey
}) => {
  const [activeTab, setActiveTab] = useState<'preset' | 'metadata' | 'features'>('preset');
  const [newFeature, setNewFeature] = useState({ title: '', description: '', icon: 'CheckSquare' });

  // Update metatada shorthand
  const updateMeta = (fields: Partial<ProjectMetadata>) => {
    onChange({ ...metadata, ...fields });
  };

  const handleAddFeature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeature.title.trim()) return;

    const feat: AppFeature = {
      id: Date.now().toString(),
      title: newFeature.title,
      description: newFeature.description || 'Description of key operational details.',
      icon: newFeature.icon
    };

    updateMeta({
      features: [...metadata.features, feat]
    });
    setNewFeature({ title: '', description: '', icon: 'CheckSquare' });
  };

  const handleRemoveFeature = (id: string) => {
    updateMeta({
      features: metadata.features.filter(f => f.id !== id)
    });
  };

  const handleToggleLanguage = (lang: string) => {
    const current = metadata.languages;
    if (current.includes(lang)) {
      if (current.length > 1) {
        updateMeta({ languages: current.filter(l => l !== lang) });
      }
    } else {
      updateMeta({ languages: [...current, lang] });
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 flex-shrink-0 w-80 md:w-96 text-slate-850 select-none shadow-sm">
      {/* Header Info - Sleek Check icon context */}
      <div className="p-5 border-b border-slate-200 bg-slate-50/60">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <div className="w-6.5 h-6.5 bg-blue-600 rounded-md flex items-center justify-center font-bold text-white shadow-sm shrink-0">
            ✓
          </div>
          <span>Workspace Parameters</span>
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 leading-normal">
          Customize specifications for PWA & marketing page
        </p>
      </div>

      {/* Tabs Menu - Refined Sleek rounded outline active indicators */}
      <div className="flex border-b border-slate-200 text-[11px] font-bold bg-slate-50/40 p-1.5 gap-1">
        <button
          onClick={() => setActiveTab('preset')}
          className={`flex-1 py-2 text-center rounded-lg cursor-pointer transition ${
            activeTab === 'preset'
              ? 'bg-white text-blue-650 shadow-sm border border-slate-200'
              : 'text-slate-500 hover:text-slate-850 hover:bg-slate-100/50'
          }`}
        >
          Templates
        </button>
        <button
          onClick={() => setActiveTab('metadata')}
          className={`flex-1 py-2 text-center rounded-lg cursor-pointer transition ${
            activeTab === 'metadata'
              ? 'bg-white text-blue-650 shadow-sm border border-slate-200'
              : 'text-slate-500 hover:text-slate-850 hover:bg-slate-100/50'
          }`}
        >
          Metadata
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={`flex-1 py-2 text-center rounded-lg cursor-pointer transition ${
            activeTab === 'features'
              ? 'bg-white text-blue-650 shadow-sm border border-slate-200'
              : 'text-slate-500 hover:text-slate-850 hover:bg-slate-100/50'
          }`}
        >
          App Features
        </button>
      </div>

      {/* Tab Panels Contents */}
      <div className="flex-grow overflow-y-auto p-5 space-y-6">
        
        {/* Preset Selection Panel */}
        {activeTab === 'preset' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-550 flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Select Showcase Launcher
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Initialize with high-fidelity pre-coded templates. Edit or expand them instantly.
              </p>

              <div className="grid grid-cols-1 gap-3">
                {/* TaskFlow Preset */}
                <button
                  type="button"
                  onClick={() => onSelectPreset('taskflow')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition flex items-start space-x-3 ${
                    selectedPresetKey === 'taskflow'
                      ? 'border-blue-600 bg-blue-50/10 ring-1 ring-blue-600/30'
                      : 'border-slate-200 bg-white hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg shrink-0 ${selectedPresetKey === 'taskflow' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center">
                      <span>TaskFlow (Productivity)</span>
                      {selectedPresetKey === 'taskflow' && <Check className="w-3.5 h-3.5 text-blue-600 ml-1.5" />}
                    </h4>
                    <p className="text-[11px] text-slate-550 leading-relaxed mt-1">
                      Task manager with Priority tags, completion stats, localStorage, English/Bangla dual language.
                    </p>
                  </div>
                </button>

                {/* FitCraft Preset */}
                <button
                  type="button"
                  onClick={() => onSelectPreset('fitcraft')}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition flex items-start space-x-3 ${
                    selectedPresetKey === 'fitcraft'
                      ? 'border-blue-600 bg-blue-50/10 ring-1 ring-blue-600/30'
                      : 'border-slate-200 bg-white hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg shrink-0 ${selectedPresetKey === 'fitcraft' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
                    🏋️‍♂️
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center">
                      <span>FitCraft Workout Tracker</span>
                      {selectedPresetKey === 'fitcraft' && <Check className="w-3.5 h-3.5 text-blue-600 ml-1.5" />}
                    </h4>
                    <p className="text-[11px] text-slate-550 leading-relaxed mt-1">
                      Hydration charts, calorie logger, dumbbell feeds tracker, English/Spanish translations.
                    </p>
                  </div>
                </button>

                {/* Custom Template Indicator */}
                <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/75 text-left">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600 mr-1.5 animate-pulse" />
                    Custom PWA Studio AI Maker
                  </h4>
                  <p className="text-[10px] text-slate-405 mt-1 leading-relaxed">
                    Choose any of the templates as a base structure, then modify inputs in standard tabs and click "Compile with Gemini AI" to build on top!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Metadata Parameters Panel */}
        {activeTab === 'metadata' && (
          <div className="space-y-4 animate-fadeIn">
            {/* App Branding */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 mb-1 flex items-center">
                <FolderHeart className="w-3.5 h-3.5 mr-1 text-blue-600" />
                App Name
              </label>
              <input
                type="text"
                value={metadata.appName}
                onChange={e => updateMeta({ appName: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-250 rounded-lg focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600/30 text-xs text-slate-855 font-medium transition"
                placeholder="e.g., TaskFlow"
              />
            </div>

            {/* App Purpose */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 mb-1">
                App Goals / Description
              </label>
              <textarea
                value={metadata.appPurpose}
                onChange={e => updateMeta({ appPurpose: e.target.value })}
                rows={3}
                className="w-full p-3 bg-slate-50 border border-slate-250 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600/30 focus:outline-none text-xs text-slate-850 leading-relaxed transition"
                placeholder="Briefly summarize what task solutions this PWA operates..."
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-555 mb-1">
                Target Audience
              </label>
              <input
                type="text"
                value={metadata.targetUsers}
                onChange={e => updateMeta({ targetUsers: e.target.value })}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-250 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600/30 focus:outline-none text-xs text-slate-855 font-medium transition"
                placeholder="Students, Athletes, Cooks, Gym-goers..."
              />
            </div>

            {/* Creator Specifications */}
            <div className="grid grid-cols-2 gap-3.5 border-t border-slate-100 pt-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 mb-1 flex items-center">
                  <User className="w-3 h-3 mr-1 text-blue-600" />
                  Creator Name
                </label>
                <input
                  type="text"
                  value={metadata.creatorName}
                  onChange={e => updateMeta({ creatorName: e.target.value })}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-600 focus:outline-none text-xs text-slate-800 transition"
                  placeholder="Sarah Sarah"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={metadata.creatorEmail}
                  onChange={e => updateMeta({ creatorEmail: e.target.value })}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-600 focus:outline-none text-xs text-slate-800 transition"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            {/* Custom Color Picker Swatches */}
            <div className="border-t border-slate-150 pt-4 space-y-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 mb-1 flex items-center">
                <Palette className="w-3.5 h-3.5 mr-1 text-blue-600" />
                Color Theme Configuration
              </label>
              
              <div className="flex flex-wrap gap-2">
                {COLOR_PRESETS.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => updateMeta({
                      primaryColor: preset.primary,
                      secondaryColor: preset.secondary,
                      accentColor: preset.accent
                    })}
                    className="flex items-center space-x-1 p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer text-[10px] font-semibold transition"
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.primary }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.secondary }} />
                    <span className="text-slate-600 text-[9px]">{preset.label}</span>
                  </button>
                ))}
              </div>

              {/* Exact Colors codes inputs */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Primary</span>
                  <div className="flex items-center h-9 px-1.5 bg-slate-100/50 border border-slate-200 rounded-lg mt-0.5">
                    <input
                      type="color"
                      value={metadata.primaryColor}
                      onChange={e => updateMeta({ primaryColor: e.target.value })}
                      className="w-4 h-4 bg-transparent border-0 cursor-pointer shrink-0"
                    />
                    <span className="text-[9px] text-slate-600 uppercase font-mono ml-1">{metadata.primaryColor.slice(1,5)}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Secondary</span>
                  <div className="flex items-center h-9 px-1.5 bg-slate-100/50 border border-slate-200 rounded-lg mt-0.5">
                    <input
                      type="color"
                      value={metadata.secondaryColor}
                      onChange={e => updateMeta({ secondaryColor: e.target.value })}
                      className="w-4 h-4 bg-transparent border-0 cursor-pointer shrink-0"
                    />
                    <span className="text-[9px] text-slate-600 uppercase font-mono ml-1">{metadata.secondaryColor.slice(1,5)}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Accent</span>
                  <div className="flex items-center h-9 px-1.5 bg-slate-100/50 border border-slate-200 rounded-lg mt-0.5">
                    <input
                      type="color"
                      value={metadata.accentColor}
                      onChange={e => updateMeta({ accentColor: e.target.value })}
                      className="w-4 h-4 bg-transparent border-0 cursor-pointer shrink-0"
                    />
                    <span className="text-[9px] text-slate-600 uppercase font-mono ml-1">{metadata.accentColor.slice(1,5)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Language Settings togglers */}
            <div className="border-t border-slate-150 pt-4 space-y-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-550 flex items-center">
                <Flag className="w-3.5 h-3.5 mr-1 text-blue-600" />
                Select Languages Support
              </label>
              
              <div className="flex flex-wrap gap-2">
                {['English', 'Bangla', 'Spanish', 'French', 'Hindi'].map(lang => {
                  const selected = metadata.languages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleToggleLanguage(lang)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                        selected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-55'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-slate-400 italic mt-1 leading-relaxed">
                Gemini compiles dedicated translation tables matching these selections cleanly.
              </p>
            </div>
          </div>
        )}

        {/* Features list creator panel */}
        {activeTab === 'features' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Features list */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center justify-between">
                <span>Core Features Specification ({metadata.features.length})</span>
              </h3>
              
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {metadata.features.length === 0 ? (
                  <div className="text-xs text-slate-400 italic p-6 border border-dashed border-slate-200 rounded-xl bg-slate-50 text-center">
                    No features specified. Add features below!
                  </div>
                ) : (
                  metadata.features.map(f => (
                    <div 
                      key={f.id} 
                      className="p-3 border border-slate-200 rounded-xl bg-slate-50 flex items-start justify-between text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                          <span className="text-[10px] bg-blue-55 rounded-md px-1 py-0.5 inline-block text-blue-600">✓</span>
                          <span>{f.title}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs">{f.description}</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => handleRemoveFeature(f.id)}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer p-1 rounded hover:bg-slate-100 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Add Features form */}
            <form onSubmit={handleAddFeature} className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                <Plus className="w-4 h-4 text-blue-600" />
                Add Customized Feature
              </h4>
              
              <div>
                <input
                  type="text"
                  placeholder="Feature Title (e.g., Stats Analyzer)"
                  value={newFeature.title}
                  onChange={e => setNewFeature({ ...newFeature, title: e.target.value })}
                  className="w-full h-9 px-2.5 bg-white border border-slate-200 rounded-md focus:border-blue-600 focus:outline-none text-xs text-slate-800"
                />
              </div>

              <div>
                <textarea
                  placeholder="Describe operational detail..."
                  value={newFeature.description}
                  onChange={e => setNewFeature({ ...newFeature, description: e.target.value })}
                  rows={2}
                  className="w-full p-2 bg-white border border-slate-200 rounded-md focus:border-blue-600 focus:outline-none text-xs text-slate-800 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between gap-2.5 pt-1">
                <select
                  value={newFeature.icon}
                  onChange={e => setNewFeature({ ...newFeature, icon: e.target.value })}
                  className="h-8.5 px-2 bg-white border border-slate-200 rounded-md text-[11px] text-slate-600 focus:outline-none"
                >
                  {PREDEFINED_ICONS.map(ic => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="h-8.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg cursor-pointer transition flex items-center space-x-1 shadow-md shadow-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Insert Feature</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* FOOTER TRIGGER BUTTON AREA */}
      <div className="p-5 border-t border-slate-200 bg-slate-50 shrink-0">
        <button
          onClick={onGenerateAI}
          disabled={isGenerating}
          className={`w-full h-11.5 cursor-pointer text-xs font-bold tracking-wider uppercase rounded-xl transition flex items-center justify-center space-x-2.5 shadow-md shadow-blue-100 ${
            isGenerating
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white ring-2 ring-blue-500/10'
          }`}
        >
          {isGenerating ? (
            <div className="flex items-center space-x-2">
              <span className="w-4.5 h-4.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <span>Compiling PWA Layouts...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4.5 h-4.5 fill-current animate-pulse text-blue-200" />
              <span>Compile with Gemini AI</span>
            </>
          )}
        </button>
        
        <p className="text-[9px] text-center text-slate-400 mt-2 font-medium">
          Powered by Gemini 3.5 Flash &middot; Completes in seconds
        </p>
      </div>
    </div>
  );
};
