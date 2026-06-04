"use client";

import { useMemo, useState } from "react";
import {
  buildCompanyLabelSet,
  getCompanyFallbackText,
  getCompanyInitials,
  isCompanyNode,
  resolveLogoSources,
} from "@/lib/companyLogo";

interface GraphNode {
  type: string;
  label: string;
}

interface GraphEdge {
  from: string;
  to: string;
  type: string;
}

interface GraphFlowPreviewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  pulse?: boolean;
  companyHint?: string;
}

/** Delay between each reveal step (You → person → company). */
const NODE_STEP_MS = 1400;
const CONNECTOR_AFTER_NODE_MS = 550;

function normalizeLabel(label: string): string {
  return label.trim().toLowerCase();
}

function normalizeEdgeType(type: string): string {
  return type.toLowerCase().replace(/\s+/g, "_");
}

function nodeRole(
  node: GraphNode,
  companyLabels: Set<string>
): "user" | "company" | "person" {
  const key = normalizeLabel(node.label);
  if (key === "user" || node.type.toLowerCase() === "user") return "user";
  if (isCompanyNode(node.type, node.label, companyLabels)) return "company";
  return "person";
}

const ROLE_ORDER: Record<"user" | "company" | "person", number> = {
  user: 0,
  person: 1,
  company: 2,
};

/** Reveal order: You, then person, then company. */
function reorderNodesForReveal(
  nodes: GraphNode[],
  companyLabels: Set<string>
): GraphNode[] {
  return [...nodes].sort(
    (a, b) =>
      ROLE_ORDER[nodeRole(a, companyLabels)] -
      ROLE_ORDER[nodeRole(b, companyLabels)]
  );
}

function orderGraphPath(
  nodes: GraphNode[],
  edges: GraphEdge[],
  companyLabels: Set<string>
): { orderedNodes: GraphNode[]; orderedEdges: GraphEdge[] } {
  if (edges.length === 0) {
    return { orderedNodes: nodes, orderedEdges: [] };
  }

  const nodeByLabel = new Map<string, GraphNode>();
  for (const n of nodes) {
    nodeByLabel.set(normalizeLabel(n.label), n);
  }

  const getNode = (label: string): GraphNode => {
    const key = normalizeLabel(label);
    const existing = nodeByLabel.get(key);
    if (existing) return existing;

    const isUser = key === "user";
    const isCompany = companyLabels.has(key);
    return {
      type: isUser ? "user" : isCompany ? "company" : "person",
      label,
    };
  };

  let startLabel = edges[0].from;
  const userEdge = edges.find((e) => normalizeLabel(e.from) === "user");
  if (userEdge) startLabel = userEdge.from;

  const orderedLabels: string[] = [];
  const seen = new Set<string>();

  function addLabel(label: string) {
    const key = normalizeLabel(label);
    if (!seen.has(key)) {
      seen.add(key);
      orderedLabels.push(label);
    }
  }

  addLabel(startLabel);
  for (const edge of edges) {
    addLabel(edge.to);
  }

  for (const n of nodes) {
    addLabel(n.label);
  }

  const pathNodes = orderedLabels.map((l) => getNode(l));
  const revealNodes = reorderNodesForReveal(pathNodes, companyLabels);

  return {
    orderedNodes: revealNodes,
    orderedEdges: buildDisplayEdges(revealNodes, edges, companyLabels),
  };
}

function buildDisplayEdges(
  orderedNodes: GraphNode[],
  edges: GraphEdge[],
  companyLabels: Set<string>
): GraphEdge[] {
  const display: GraphEdge[] = [];
  for (let i = 0; i < orderedNodes.length - 1; i++) {
    const from = orderedNodes[i];
    const to = orderedNodes[i + 1];
    display.push({
      from: from.label,
      to: to.label,
      type: connectorLabelBetween(from, to, edges, companyLabels),
    });
  }
  return display;
}

function connectorLabelBetween(
  from: GraphNode,
  to: GraphNode,
  edges: GraphEdge[],
  companyLabels: Set<string>
): string {
  const fromKey = normalizeLabel(from.label);
  const toKey = normalizeLabel(to.label);

  const direct = edges.find(
    (e) =>
      (normalizeLabel(e.from) === fromKey &&
        normalizeLabel(e.to) === toKey) ||
      (normalizeLabel(e.from) === toKey && normalizeLabel(e.to) === fromKey)
  );
  if (direct) return direct.type;

  const fromRole = nodeRole(from, companyLabels);
  const toRole = nodeRole(to, companyLabels);

  if (fromRole === "user" && toRole === "person") {
    const met = edges.find((e) => normalizeEdgeType(e.type) === "met");
    if (met) return met.type;
  }

  if (fromRole === "person" && toRole === "company") {
    const worksAt = edges.find(
      (e) => normalizeEdgeType(e.type) === "works_at"
    );
    if (worksAt) return worksAt.type;
  }

  if (fromRole === "user" && toRole === "company") {
    const worksAt = edges.find(
      (e) => normalizeEdgeType(e.type) === "works_at"
    );
    if (worksAt) return worksAt.type;
  }

  return edges[0]?.type ?? "connected";
}

function revealDelayForNode(
  node: GraphNode,
  companyLabels: Set<string>
): number {
  return ROLE_ORDER[nodeRole(node, companyLabels)] * NODE_STEP_MS;
}

function GraphNodeAvatar({
  node,
  companyLabels,
}: {
  node: GraphNode;
  companyLabels: Set<string>;
}) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [logoFailed, setLogoFailed] = useState(false);

  const type = node.type.toLowerCase();
  const isUser = normalizeLabel(node.label) === "user" || type === "user";
  const isCompany = isCompanyNode(type, node.label, companyLabels);

  const sources = isCompany ? resolveLogoSources(node.label) : null;
  const activeSrc =
    logoFailed || !sources ? null : sources[sourceIndex] ?? null;

  const ringClass = isUser
    ? "ring-slate-300 bg-slate-800 text-white"
    : isCompany
      ? "ring-[#FF9B3D]/50 bg-white"
      : "ring-[#35B894]/50 bg-[#35B894]/10 text-[#35B894]";

  function handleLogoError() {
    if (sources && sourceIndex < sources.length - 1) {
      setSourceIndex((i) => i + 1);
    } else {
      setLogoFailed(true);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full ring-4 sm:h-16 sm:w-16 ${ringClass}`}
      >
        {isUser ? (
          <svg
            className="h-6 w-6 text-white/90"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        ) : isCompany && activeSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={activeSrc}
            src={activeSrc}
            alt=""
            className="h-full w-full object-contain p-1.5"
            onError={handleLogoError}
          />
        ) : isCompany ? (
          <span className="px-1 text-center text-[10px] font-bold leading-tight text-[#FF9B3D] sm:text-xs">
            {getCompanyFallbackText(node.label)}
          </span>
        ) : (
          <span className="text-sm font-bold">{getCompanyInitials(node.label)}</span>
        )}
      </div>
      <span className="max-w-[88px] truncate text-center text-xs font-semibold text-slate-700 sm:max-w-[100px]">
        {isUser ? "You" : node.label}
      </span>
    </div>
  );
}

function FlowConnector({
  type,
  delayMs,
  vertical = false,
}: {
  type: string;
  delayMs: number;
  vertical?: boolean;
}) {
  if (vertical) {
    return (
      <div
        className="graph-connector-enter-slow flex flex-col items-center py-2"
        style={{ animationDelay: `${delayMs}ms` }}
      >
        <div className="relative h-8 w-px">
          <div className="absolute inset-0 bg-slate-200" />
          <div className="graph-flow-line-vertical absolute inset-0 w-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
        </div>
        <span
          className="mt-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600 ring-1 ring-slate-200"
          style={{ animationDelay: `${delayMs}ms` }}
        >
          {type.replace(/_/g, " ")}
        </span>
      </div>
    );
  }

  return (
    <div
      className="graph-connector-enter-slow relative mx-1 flex min-w-[48px] max-w-[120px] flex-1 flex-col items-center justify-center sm:mx-2 sm:min-w-[64px]"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="relative h-0.5 w-full sm:h-px">
        <div className="absolute inset-0 rounded-full bg-slate-200" />
        <div
          className="graph-flow-line absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          style={{ animationDelay: `${delayMs}ms` }}
        />
        <span
          className="graph-flow-dot absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary shadow-sm"
          style={{ animationDelay: `${delayMs}ms` }}
        />
      </div>
      <span className="mt-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600 ring-1 ring-slate-200 sm:text-xs">
        {type.replace(/_/g, " ")}
      </span>
    </div>
  );
}

export function GraphFlowPreview({
  nodes,
  edges,
  pulse = false,
  companyHint,
}: GraphFlowPreviewProps) {
  const companyLabels = useMemo(
    () =>
      buildCompanyLabelSet(
        edges,
        [
          companyHint,
          ...nodes.filter((n) => n.type.toLowerCase() === "company").map((n) => n.label),
        ].filter((s): s is string => !!s)
      ),
    [edges, companyHint, nodes]
  );

  if (edges.length === 0 && nodes.length === 0) return null;

  const { orderedNodes, orderedEdges } = orderGraphPath(nodes, edges, companyLabels);
  const useVertical = orderedNodes.length >= 3;

  return (
    <div
      className={`graph-flow-light relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${
        pulse ? "capture-graph-pulse" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
        aria-hidden
      />

      <div className="relative z-10">
        <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Relationship flow
          </p>
          <div className="flex flex-wrap gap-2 text-[10px] font-medium text-slate-500">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-slate-500" /> You
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#35B894]" /> Person
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#FF9B3D]" /> Company
            </span>
          </div>
        </div>

        <div
          className={
            useVertical
              ? "flex flex-col items-center gap-2 py-2"
              : "flex flex-wrap items-center justify-center py-2 sm:flex-nowrap"
          }
        >
          {orderedNodes.map((node, i) => {
            const nodeDelay = revealDelayForNode(node, companyLabels);
            const connectorDelay =
              nodeDelay + CONNECTOR_AFTER_NODE_MS;

            return (
              <div
                key={`${node.label}-${i}`}
                className={
                  useVertical ? "flex flex-col items-center" : "flex items-center"
                }
              >
                <div
                  className="graph-node-enter-slow"
                  style={{ animationDelay: `${nodeDelay}ms` }}
                >
                  <GraphNodeAvatar node={node} companyLabels={companyLabels} />
                </div>
                {i < orderedEdges.length && (
                  <FlowConnector
                    type={orderedEdges[i].type}
                    delayMs={connectorDelay}
                    vertical={useVertical}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
