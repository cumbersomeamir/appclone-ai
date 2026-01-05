
export interface Screen {
  name: string;
  description: string;
  keyComponents: string[];
  layoutType: string;
  visualReference?: string;
}

export interface AppBlueprint {
  name: string;
  category: string;
  tagline: string;
  summary: string;
  features: Feature[];
  techStack: TechStack;
  uiDesign: UIDesign;
  userFlow: string[];
  suggestedSchema: string;
  initialCode: string;
  screens: Screen[];
  searchSources: { uri: string; title: string }[];
}

export interface Feature {
  name: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  complexity: 'Simple' | 'Complex';
}

export interface TechStack {
  frontend: string[];
  backend: string[];
  database: string[];
  auth: string;
  hosting: string;
}

export interface UIDesign {
  primaryColor: string;
  secondaryColor: string;
  fontStyle: string;
  layoutPattern: string;
  components: string[];
}
