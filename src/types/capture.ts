export interface ProfileRole {
  title?: string;
  company?: string;
  duration?: string;
  location?: string;
}

export interface EducationItem {
  school?: string;
  degree?: string;
  field?: string;
  dates?: string;
}

export interface ProfileAnalysisResponse {
  success: boolean;
  is_linkedin_profile: boolean;
  usability: "usable" | "blurry" | "cropped" | "not_linkedin" | "too_thin" | "unknown";
  profile: {
    name?: string;
    headline?: string;
    current_role?: string;
    current_company?: string;
    location?: string;
    past_roles: ProfileRole[];
    skills: string[];
    education: EducationItem[];
  };
  follow_up_questions: string[];
  confidence: number;
  explanation: string;
  error?: string;
}

export type MessageIntent =
  | "add_to_search"
  | "remove_from_search"
  | "add_contact"
  | "update_contact"
  | "add_note"
  | "unknown";

export interface MessageActionResponse {
  success: boolean;
  intent: MessageIntent;
  params: Record<string, unknown>;
  confidence: number;
  explanation: string;
  graph_preview?: {
    nodes: Array<{ type: string; label: string }>;
    edges: Array<{ from: string; to: string; type: string }>;
  };
  error?: string;
}
