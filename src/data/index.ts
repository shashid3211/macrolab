/**
 * MacroLab Central Data Provider
 * All dynamic content is structured in dedicated JSON data files and loaded here.
 */

import companyData from './company.json';
import programsData from './programs.json';
import edverseData from './edverse.json';
import institutionalSolutionsData from './institutionalSolutions.json';
import workshopsAndInternshipsData from './workshopsAndInternships.json';
import testimonialsData from './testimonials.json';
import clientsData from './clients.json';
import processData from './process.json';
import faqsData from './faqs.json';

export interface CompanyConfig {
  companyName: string;
  legalName: string;
  domain: string;
  tagline: string;
  supportingStatement: string;
  location: {
    city: string;
    state: string;
    country: string;
    displayAddress: string;
    geoRegion: string;
    coordinates: { lat: number; lng: number };
  };
  contact: {
    email: string;
    phone: string;
    phoneDisplay: string;
    institutionalDeskEmail: string;
    admissionsEmail: string;
  };
  socialLinks: Record<string, string>;
  navigation: Array<{ label: string; href: string }>;
  enquiryCategories: string[];
}

export interface DetailedModule {
  moduleNumber: string;
  title: string;
  details: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  curriculumOverview: string;
  topics: string[];
  detailedModules?: DetailedModule[];
  keyTechnologies: string[];
  practicalOutcomes: string[];
  targetAudience: string;
  deliveryFormat: string;
}

export interface EdverseConfig {
  name: string;
  subheading: string;
  tagline: string;
  externalUrl: string;
  isExternalLive: boolean;
  description: string;
  keyPillars: Array<{ title: string; description: string }>;
  schoolCurriculumStages: Array<{ stage: string; name: string; focus: string }>;
  collegeCurriculumStages: Array<{ stage: string; name: string; focus: string }>;
}

export interface InstitutionalSolution {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  implementationModel: string;
}

export interface WorkshopOffering {
  id: string;
  title: string;
  type: 'online' | 'offline' | 'hybrid';
  category: 'workshop' | 'bootcamp' | 'internship';
  description: string;
  focusAreas: string[];
  highlights: string[];
  targetLearners: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  institution: string;
  category: string;
  quote: string;
  metric: string;
  focus: string;
}

export interface ClientPartnerItem {
  id: string;
  name: string;
  region: string;
  tier: string;
  engagementType: string;
  cohortSize: string;
  impactSummary: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  phase: string;
  description: string;
  deliverables: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

// Export raw loaded JSON datasets
export const company: CompanyConfig = companyData as CompanyConfig;
export const programs: ProgramItem[] = programsData as ProgramItem[];
export const edverse: EdverseConfig = edverseData as EdverseConfig;
export const institutionalSolutions: InstitutionalSolution[] = institutionalSolutionsData as InstitutionalSolution[];
export const workshopsAndInternships: WorkshopOffering[] = workshopsAndInternshipsData as WorkshopOffering[];
export const testimonials: TestimonialItem[] = testimonialsData as TestimonialItem[];
export const clients: ClientPartnerItem[] = clientsData as ClientPartnerItem[];
export const processSteps: ProcessStep[] = processData as ProcessStep[];
export const faqs: FaqItem[] = faqsData as FaqItem[];

// Utility getters
export function getProgramById(id: string): ProgramItem | undefined {
  return programs.find((p) => p.id === id);
}

export function getWorkshopsByCategory(category: string): WorkshopOffering[] {
  if (category === 'all') return workshopsAndInternships;
  return workshopsAndInternships.filter((item) => item.category === category);
}

export function getTestimonialsByCategory(category: string): TestimonialItem[] {
  if (!category || category === 'all') return testimonials;
  return testimonials.filter((t) => t.category.toLowerCase().includes(category.toLowerCase()));
}
