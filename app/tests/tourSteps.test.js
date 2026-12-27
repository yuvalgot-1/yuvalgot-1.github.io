import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TOUR_STEPS } from '../src/utils/tourSteps.js';

const header = readFileSync(new URL('../src/components/Header.jsx', import.meta.url), 'utf8');

describe('tour steps', () => {
  it('shows the light/dark switch third', () => {
    const theme = TOUR_STEPS[2];
    expect(theme.selector).toBe('[data-tour="theme"]');
    expect(theme.title).toBe('יום או לילה?');
  });

  it('asks to add the site to the home screen just before the last step, in the middle of the screen', () => {
    const install = TOUR_STEPS[TOUR_STEPS.length - 2];
    expect(install.id).toBe('install');
    expect(install.selector).toBeNull();
    expect(install.text).toContain('מסך מלא');
  });

  it('ends with the "written by hikers" note', () => {
    const last = TOUR_STEPS[TOUR_STEPS.length - 1];
    expect(last.selector).toBe('.feed .human-note');
    expect(last.title).toBe('נכתב על ידי מטיילים');
  });

  it('points at an element the header actually marks', () => {
    expect(header).toContain('data-tour="theme"');
    expect(header).toContain('data-tour="search"');
  });

  it('gives every step a Hebrew title and text', () => {
    for (const s of TOUR_STEPS) {
      expect(s.title).toMatch(/[\u0590-\u05FF]/);
      expect(s.text).toMatch(/[\u0590-\u05FF]/);
    }
  });
});
