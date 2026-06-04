type FieldIconName =
  | "name"
  | "company"
  | "location"
  | "role"
  | "headline"
  | "skills"
  | "education"
  | "experience"
  | "generic";

function normalizeFieldKey(key: string): FieldIconName {
  const k = key.toLowerCase().replace(/\s+/g, "_");

  if (
    k === "name" ||
    k === "person_name" ||
    k === "contact_name" ||
    k.includes("person") && k.includes("name")
  ) {
    return "name";
  }
  if (k === "company" || k === "employer" || k === "organization") {
    return "company";
  }
  if (
    k === "location" ||
    k === "city" ||
    k === "place" ||
    k.includes("location") ||
    k.includes("city")
  ) {
    return "location";
  }
  if (
    k === "role" ||
    k === "title" ||
    k === "job" ||
    k === "current_role" ||
    k === "position"
  ) {
    return "role";
  }
  if (k === "headline" || k === "tagline") return "headline";
  if (k === "skills" || k === "skill") return "skills";
  if (k === "education" || k === "school" || k === "degree") return "education";
  if (
    k === "experience" ||
    k === "past_roles" ||
    k === "work_history" ||
    k.includes("experience")
  ) {
    return "experience";
  }
  return "generic";
}

const ICON_CLASS = "h-4 w-4 shrink-0";

function IconPaths({ name }: { name: FieldIconName }) {
  switch (name) {
    case "name":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      );
    case "company":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      );
    case "location":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      );
    case "role":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      );
    case "headline":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
        />
      );
    case "skills":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      );
    case "education":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824 2.998 12.078 12.078 0 01.665-6.479L12 14zm0 0v7"
        />
      );
    case "experience":
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      );
    default:
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      );
  }
}

export function FieldIcon({
  field,
  className = "text-slate-400",
}: {
  field: string;
  className?: string;
}) {
  const name = normalizeFieldKey(field);
  return (
    <svg
      className={`${ICON_CLASS} ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <IconPaths name={name} />
    </svg>
  );
}

export function formatParamLabel(key: string): string {
  return key.replace(/_/g, " ");
}
