// Tangled lines meet in one point and leave as straight, separate ones.
// The drawing is stretched to its box, so strokes keep their width with
// `non-scaling-stroke`, and the point is a normal element that stays round.
const WIDTH = 600;
const HEIGHT = 400;
const HUB = { x: 380, y: 200 };
const INPUTS = 13;

const round = (value) => Number(value.toFixed(1));

const inputPath = (index) => {
  const start = ((index + 0.5) / INPUTS) * HEIGHT;
  const swing = Math.sin(index * 2.4) * 120;
  const drift = Math.cos(index * 1.7) * 90;

  return [
    `M0 ${round(start)}`,
    `C90 ${round(start + swing)} 130 ${round(start - swing)} 200 ${round(200 + drift)}`,
    `S310 ${HUB.y} ${HUB.x} ${HUB.y}`,
  ].join(" ");
};

const outputPath = (index, outputs) => {
  const y = round(((index + 0.5) / outputs) * HEIGHT);
  return `M${HUB.x} ${HUB.y} C450 ${HUB.y} 450 ${y} 520 ${y} L${WIDTH} ${y}`;
};

const SignalGraphic = ({ outputs = 4 }) => (
  <div className="signal" aria-hidden="true">
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
      {Array.from({ length: INPUTS }, (_, index) => (
        <path key={index} d={inputPath(index)} className="signal-in" />
      ))}
      {[2, 6, 10].map((index) => (
        <path
          key={index}
          d={inputPath(index)}
          pathLength="100"
          className="signal-pulse"
          style={{ animationDelay: `${index * -0.45}s` }}
        />
      ))}
      {Array.from({ length: outputs }, (_, index) => (
        <path key={index} d={outputPath(index, outputs)} className="signal-out" />
      ))}
    </svg>
    <span
      className="signal-hub"
      style={{ left: `${(HUB.x / WIDTH) * 100}%`, top: "50%" }}
    />
  </div>
);

export default SignalGraphic;
