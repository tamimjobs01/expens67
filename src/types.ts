/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AppFeature {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface ProjectMetadata {
  appName: string;
  appPurpose: string;
  targetUsers: string;
  creatorName: string;
  creatorEmail: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  uiStyle: 'Clean & Modern' | 'Minimalist' | 'Professional & Bold' | 'Tech Retro';
  features: AppFeature[];
  languages: string[]; // e.g., ["English", "Bangla"] or ["English", "Spanish"]
  selectedTheme: 'light' | 'dark' | 'dual';
}

export interface GeneratedProject {
  metadata: ProjectMetadata;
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
}
