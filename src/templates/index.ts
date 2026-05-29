/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GeneratedProject } from '../types';
import { taskflowTemplate } from './taskflow';
import { fitcraftTemplate } from './fitcraft';

export const presetTemplates: Record<string, GeneratedProject> = {
  taskflow: taskflowTemplate,
  fitcraft: fitcraftTemplate
};
