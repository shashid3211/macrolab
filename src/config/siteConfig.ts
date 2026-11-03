/**
 * MacroLab Central Configuration
 * Dynamically populated by reading dedicated JSON data files in src/data/
 */

import {
  company,
  programs,
  edverse,
  institutionalSolutions,
  workshopsAndInternships,
  testimonials,
  clients,
  processSteps,
  faqs,
  ProgramItem,
  WorkshopOffering,
  InstitutionalSolution,
  TestimonialItem,
  ClientPartnerItem,
  ProcessStep,
  FaqItem,
} from '../data/index';

export type {
  ProgramItem as ProgramDetails,
  WorkshopOffering,
  InstitutionalSolution,
  TestimonialItem,
  ClientPartnerItem,
  ProcessStep,
  FaqItem,
};

export const SITE_CONFIG = {
  ...company,
  edverse,
  advancedPrograms: programs,
  institutionalSolutions,
  workshopsAndInternships,
  testimonials,
  clients,
  processSteps,
  faqs,
};
