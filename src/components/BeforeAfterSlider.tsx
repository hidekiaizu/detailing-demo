import { useState } from "react";

type Props = {
  item: {
    title: string;
    copy: string;
    beforeClass: string;
    afterClass: string;
    beforeImage?: string;
    afterImage?: string;
  };
};

export function BeforeAfterSlider({ item }: Props) {
  const [value, setValue] = useState(54);

  return (
    <article className="compare-card">
      <div className="compare-media" style={{ "--split": `${value}%` } as React.CSSProperties}>
        {item.afterImage ? (
          <img className="compare-layer compare-after compare-photo" src={item.afterImage} alt={`${item.title} after`} />
        ) : (
          <div className={`compare-layer compare-after generated-asset ${item.afterClass}`} />
        )}
        {item.beforeImage ? (
          <img className="compare-layer compare-before compare-photo" src={item.beforeImage} alt={`${item.title} before`} />
        ) : (
          <div className={`compare-layer compare-before generated-asset ${item.beforeClass}`} />
        )}
        <div className="compare-handle" aria-hidden="true" />
        <input
          aria-label={`Before and after slider for ${item.title}`}
          type="range"
          min="5"
          max="95"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
        <span className="before-tag">Before</span>
        <span className="after-tag">After</span>
      </div>
      <div className="compare-copy">
        <h3>{item.title}</h3>
        <p>{item.copy}</p>
      </div>
    </article>
  );
}
