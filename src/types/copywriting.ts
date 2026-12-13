export interface CopywritingTemplate {
  id: string;
  code: string;
  title: string;
  category_id: string;
  category_name: string;
  goal?: string | null;
  formula?: string | null;
  template_text: string;
  example_text?: string | null;
}

export interface CopywritingCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  templates: CopywritingTemplate[];
}

export interface CopywritingFormula {
  name: string;
  structure: string;
  best_for: string;
}

export interface CopywritingPlatformGuide {
  platform: string;
  character: string;
  focus: string;
}

export interface CopywritingHookGroup {
  name: string;
  hooks: string[];
}

export interface CopywritingCtaGoal {
  goal: string;
  example: string;
}

export interface CopywritingLibraryResponse {
  categories: CopywritingCategory[];
  formulas: CopywritingFormula[];
  platforms: CopywritingPlatformGuide[];
  hook_groups: CopywritingHookGroup[];
  cta_goals: CopywritingCtaGoal[];
  total_templates: number;
}

export interface CopywritingChatMessage {
  role: "user" | "assistant";
  content: string;
  meta?: {
    used_template_title?: string | null;
    used_category_name?: string | null;
    platform?: string | null;
    formula?: string | null;
  };
}

export interface CopywritingGenerateRequest {
  prompt: string;
  category_id?: string | null;
  template_id?: string | null;
  platform?: string | null;
  formula?: string | null;
  tone?: string | null;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface CopywritingGenerateResponse {
  reply: string;
  used_template_id?: string | null;
  used_template_title?: string | null;
  used_category_name?: string | null;
  platform?: string | null;
  formula?: string | null;
}
