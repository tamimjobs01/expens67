/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Lazy-loaded Gemini AI client helper
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY is not configured. Please add it via the Secrets panel in Settings.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI PWA and Website Generation API
app.post('/api/generate', async (req, res) => {
  try {
    const { 
      appName, 
      appPurpose, 
      targetUsers, 
      creatorName, 
      creatorEmail,
      primaryColor,
      secondaryColor,
      accentColor,
      uiStyle,
      features,
      languages,
      selectedTheme
    } = req.body;

    // Validate request inputs
    if (!appName || !appPurpose) {
      res.status(400).json({ error: 'App Name and App Purpose are required.' });
      return;
    }

    let ai;
    try {
      ai = getGeminiClient();
    } catch (err: any) {
      res.status(403).json({ error: err.message || 'Gemini API Key is not configured.' });
      return;
    }

    // Prepare feature string summary
    const featureSummary = features && features.length > 0 
      ? features.map((f: any) => `- **${f.title}**: ${f.description} (Suggested Icon: ${f.icon})`).join('\n')
      : '- Standard single-list addition / editing / deletion interface';

    // Construct developer prompt
    const developerPrompt = `You are an expert full-stack developer specializing in Progressive Web Apps (PWAs), high-converting marketing landing pages, and clean interactive CDN templates.
Your objective is to generate the COMPLETE source code files for a fully working, self-contained Progressive Web App (PWA) and its corresponding Landing Page based on these parameters:

### App Specifications
- **App Name**: ${appName}
- **App Purpose / Core Utilities**: ${appPurpose}
- **Target Audience / End Users**: ${targetUsers || 'General Public'}
- **Creator Name**: ${creatorName || 'Anonymous'}
- **Creator Contact Email**: ${creatorEmail || 'hello@example.com'}
- **Branding Color Palette**: Primary (${primaryColor || '#3B82F6'}), Secondary (${secondaryColor || '#10B981'}), Accent (${accentColor || '#F59E0B'})
- **Visual UI Aesthetic Theme**: ${uiStyle || 'Clean & Modern'}
- **Bilingual Translations Support**: Dual-language localized support for: ${languages ? languages.join(' and ') : 'English'}. Include a clearly styled Language switch button "Language/ভাষা" or similar based on languages.
- **Color Theme Selection**: ${selectedTheme || 'dual'} (Support dark, light, or toggle options)

### Application Feature Requirements
Provide complete, functional forms, buttons, controls, and list rendering for:
${featureSummary}

### Technical Layout Guidelines:
1. **appHtml**: Must be a single, complete, copy-pasteable HTML file containing all logic, styling (via standard Tailwind CDN <script src="https://cdn.tailwindcss.com"></script>), utility components, icons (via Lucide Icon CDN), and interactive stats charts (via Chart.js CDN <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>).
   - High Contrast colors fitting the aesthetic. No broken UI, spacing overlaps, or micro-bugs.
   - Standard React-like Vanilla JS state management. Saving, modifying, deleting items instantly updates browser local storage!
   - Full search search input, active category selections, status filters (Pending vs Completed).
   - Solid local storage JSON backups exporter and importer (inputs element type file), plus a "Reset / Clear All Workspace" button.
2. **websiteHtml**: A single-file HTML layout representing a landing page.
   - It should contain a stunning Hero section displaying a mock browser frame or phone frame that runs a static scaled screenshot or interactive visualization of the app.
   - Grids displaying feature lists with beautiful vector hover states and descriptive benefit labels.
   - How It Works clear step-by-step numbers card interface.
   - Clean Creator bio matching the user metadata (Sarah Sarah, etc.) and email linkages.
   - Highlight prominent "Launch App" buttons directing straight to "../app/index.html".
3. **logo.svg** and **websiteLogoSvg**: Return valid XML string tags. No complex external files. Represent logo graphics styled elegantly to match the brand.
4. **manifest.json**: Clean valid JSON configuration linking start_url to "./index.html" and using "logo.svg" for standard launcher icons.
5. **service-worker.js**: Basic cache caching index.html and offline storage files.
6. **readmeMd** & **deploymentGuideMd**: Clean detailed documentation about structures, setup, and deploying on GitHub Pages.

IMPORTANT: Do not return placeholder comments inside code files like "// add rest of features here". Return fully coded and executable applications. Try to use rich dummy databases so the user sees a beautiful initialized state immediately instead of an empty screen!`;

    // Prompt Gemini with strict JSON schema response matching types
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: developerPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            appHtml: {
              type: Type.STRING,
              description: 'Complete copy-pasteable HTML code of the self-contained PWA application files, including inline styles, Tailwind, Chart.js statistics graphs, full English/bilingual UI translating menus, and working localStorage.'
            },
            websiteHtml: {
              type: Type.STRING,
              description: 'Complete copy-pasteable HTML code of the landing page website, including hero panels, step instructions, and launcher calls.'
            },
            manifestJson: {
              type: Type.STRING,
              description: 'Full manifest.json configuration schema representing PWA options.'
            },
            serviceWorkerJs: {
              type: Type.STRING,
              description: 'Full caching service-worker.js script.'
            },
            appLogoSvg: {
              type: Type.STRING,
              description: 'Elegantly styled raw vector graphics inline SVG code representing the main app launcher icon.'
            },
            websiteLogoSvg: {
              type: Type.STRING,
              description: 'Valid inline SVG vector graphics representing the website navbar logo.'
            },
            readmeMd: {
              type: Type.STRING,
              description: 'Markdown formatted README explaining features, folder tree structures, and usage scopes.'
            },
            deploymentGuideMd: {
              type: Type.STRING,
              description: 'Markdown formatted DEPLOYMENT_GUIDE detailing free GitHub Pages setup guides, installation instructions for smartphones.'
            }
          },
          required: [
            'appHtml', 'websiteHtml', 'manifestJson', 'serviceWorkerJs', 'appLogoSvg', 'websiteLogoSvg', 'readmeMd', 'deploymentGuideMd'
          ]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('Received empty response from generation engine.');
    }

    const payload = JSON.parse(resultText);
    res.json(payload);

  } catch (error: any) {
    console.error('Generation Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate project code assets.' });
  }
});

// Server boot assembly
async function startServer() {
  // Vite Middleware mounting in development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve production bundle from dist folder
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server successfully started on http://0.0.0.0:${PORT}`);
  });
}

startServer();
