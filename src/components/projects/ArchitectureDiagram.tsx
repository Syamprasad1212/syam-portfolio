import React from "react";
import { ArrowRight } from "lucide-react";
import { ArchitectureNode } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  compact?: boolean;
}

export function ArchitectureDiagram({ nodes, compact = false }: ArchitectureDiagramProps) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-elevated/60 px-3 py-2.5">
        {nodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            <span className="rounded border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-[10px] text-text-secondary">
              {node.label}
            </span>
            {idx < nodes.length - 1 && (
              <ArrowRight className="h-3 w-3 shrink-0 text-accent/70" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
          System Architecture &amp; Data Flow
        </span>
        <span className="font-mono text-[11px] text-accent">
          {nodes.length} Stages
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, idx) => (
          <div key={node.id} className="relative flex items-stretch">
            <div className="flex w-full flex-col justify-between rounded-lg border border-border-subtle bg-bg-elevated/70 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-accent">
                    0{idx + 1}
                  </span>
                  {idx < nodes.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-text-muted lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h4 className="mt-2 text-sm font-semibold text-text-primary">
                  {node.label}
                </h4>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                {node.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
