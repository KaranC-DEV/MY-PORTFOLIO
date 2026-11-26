import React from "react";
export default function SectionTitle({ index, eyebrow, title, accent }) {
  return (
    <div className="section-title">
      <div className="section-eyebrow">
        <span>{index}</span>
        <i />
        {eyebrow}
      </div>
      <h2>
        {title}
        <span className="title-accent">{accent || "."}</span>
      </h2>
    </div>
  );
}
