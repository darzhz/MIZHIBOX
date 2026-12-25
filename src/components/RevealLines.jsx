export function RevealLines({ as: Tag = 'h2', lines, className = '', id }) {
  return (
    <Tag id={id} className={`reveal-lines ${className}`.trim()} data-reveal>
      {lines.map((line, index) => (
        <span className="reveal-line" key={index}>
          <span style={{ '--line-delay': `${index * 95}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
