const FlowDiagram = ({ steps, compact = false }) => (
  <ol className={`flow ${compact ? "flow-compact" : ""}`} style={{ "--steps": steps.length }}>
    {steps.map((step) => (
      <li key={step.title}>
        <span className="flow-title">{step.title}</span>
        {!compact && <span className="flow-detail">{step.detail}</span>}
      </li>
    ))}
  </ol>
);

export default FlowDiagram;
