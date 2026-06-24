"use client";
import { useState } from "react";
import { ProjectMockup } from "./Mockups";
import { FILTERS } from "@/lib/site";

export default function ProjectsFilter({ projects }) {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.cat === filter);

  return (
    <>
      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f.key} className={filter === f.key ? "on" : ""} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="proj-grid">
        {shown.map((p) => (
          <article className="proj" key={p.id}>
            <div className="proj__media"><ProjectMockup id={p.id} /></div>
            <div className="proj__body">
              <div className="proj__meta">{p.type}</div>
              <h3>{p.title}</h3>
              <p className="proj__desc">{p.desc}</p>
              <div className="proj__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
