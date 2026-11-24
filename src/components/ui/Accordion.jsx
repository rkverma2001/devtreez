import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Accessible accordion: each header is a real <button> with aria-expanded/aria-controls,
 * and the panel is a labelled region. Panels are rendered (hidden) so content is in the HTML.
 */
export default function Accordion({ items, defaultOpen = -1, headingLevel = 3, className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Heading = `h${headingLevel}`;

  return (
    <div className={`divide-y divide-white/10 rounded-3xl border border-white/10 bg-surface ${className}`}>
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${base}-btn-${i}`;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.id ?? item.title}>
            <Heading className="m-0">
              <button
                type="button"
                id={btnId}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="w-full min-h-11 flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold hover:text-brand transition-colors cursor-pointer"
              >
                <span>{item.title}</span>
                <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-brand transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!expanded} className="px-6 pb-6 text-gray-300 leading-relaxed">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
