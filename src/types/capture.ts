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
