"use client";
import { useRef, useState } from "react";

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);
  const refs = useRef([]);

  return (
    <div className="faq">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={i} className={`faq-item${open ? " open" : ""}`}>
            <button
              className="faq-q"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? -1 : i)}
            >
              {item.q}
              <span className="pm" aria-hidden="true" />
            </button>
            <div
              className="faq-a"
              ref={(el) => (refs.current[i] = el)}
              style={{ maxHeight: open && refs.current[i] ? refs.current[i].scrollHeight + "px" : 0 }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
