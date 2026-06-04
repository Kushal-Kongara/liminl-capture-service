import { JsonBlock } from "@/components/ui/JsonBlock";
import type { ProfileAnalysisResponse } from "@/types/capture";
import type { QuestionState } from "./FollowUpQuestions";

interface EnrichedContextPreviewProps {
  profile: ProfileAnalysisResponse["profile"];
  questions: string[];
  questionStates: QuestionState[];
}

export function EnrichedContextPreview({
  profile,
  questions,
  questionStates,
}: EnrichedContextPreviewProps) {
  if (questions.length === 0 || questionStates.length !== questions.length) return null;

  const enrichedContext = {
    profile,
    follow_up_answers: questions.map((q, i) => ({
      question: q,
      answer: questionStates[i]?.savedAnswer ?? null,
      skipped: questionStates[i]?.skipped ?? false,
    })),
    storage: "session_only_not_persisted",
  };

  return (
    <details>
      <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-600">
        Enriched context preview
      </summary>
      <JsonBlock data={enrichedContext} />
    </details>
  );
}
