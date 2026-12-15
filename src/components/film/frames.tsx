import { Box, Dot, Frame, Label, Line } from "./iso";

// Static SVG frames: the readable, no-3D version of every scene. Phase 2+
// swaps some of them for a lazy 3D stage; these stay as the fallback.

export function OpeningFrame() {
  return (
    <Frame label="A hand-drawn question mark lifting into a solid block" oy={150} h={310}>
      <g transform="translate(-210 -150)">
        <g className="sketch" fill="none">
          <path pathLength={1} d="M118 108 C112 58 196 50 202 100 C206 136 158 142 156 182" />
          <path pathLength={1} d="M156 216 L156 218" />
          <path pathLength={1} d="M84 238 C150 262 250 262 330 232" />
        </g>
        <text className="frame-hand" x="210" y="300" textAnchor="middle">how does it work?</text>
      </g>
      <g className="cube-fallback">
        <Box x={20} y={-70} z={-10} w={64} d={64} h={64} />
        <Line from={[52, -38, 54]} to={[52, -38, 90]} className="lane lane-dash" />
        <Box x={36} y={-54} z={96} w={32} d={32} h={14} tone="data" dashed />
      </g>
    </Frame>
  );
}

export function SpeedFrame() {
  const ks = [-70, -35, 0, 35, 70];
  return (
    <Frame label="One data source splitting into five parallel lanes that feed many screens" oy={120} h={260}>
      <Box x={-90} y={-90} w={60} d={60} h={50} tone="data" />
      <Label at={[-124, 4, 0]} anchor="end">one source</Label>
      {ks.map((k) => (
        <Line key={`l${k}`} from={[-60, -60, 50]} to={[50 + k, 50 - k, 34]} />
      ))}
      {ks.map((k) => (
        <g key={`s${k}`}>
          <Dot at={[-60 + (110 + k) * 0.4, -60 + (110 - k) * 0.4, 44]} />
          <Dot at={[-60 + (110 + k) * 0.75, -60 + (110 - k) * 0.75, 38]} />
        </g>
      ))}
      {ks.map((k) => (
        <Box key={`b${k}`} x={50 + k - 13} y={50 - k - 3} w={26} d={6} h={34} />
      ))}
      <Label at={[50, 50, -34]}>thousands of screens</Label>
    </Frame>
  );
}

export function TrustFrame() {
  return (
    <Frame label="Requests passing through three gates; an unsafe request is stopped at the second" oy={125} h={250}>
      <Line from={[-130, -12, 4]} to={[130, -12, 4]} />
      <Line from={[-130, 12, 4]} to={[-10, 12, 4]} />
      <Box x={-84} y={-34} w={8} d={68} h={62} />
      <Dot at={[-110, -12, 4]} />
      <Dot at={[-110, 12, 4]} tone="stop" />
      <Dot at={[-48, -12, 4]} />
      <Box x={-14} y={-34} w={8} d={68} h={62} />
      <Dot at={[-30, 12, 4]} tone="stop" />
      <g className="cross">
        <Line from={[-30, 4, 30]} to={[-30, 20, 14]} className="cross-line" />
        <Line from={[-30, 20, 30]} to={[-30, 4, 14]} className="cross-line" />
      </g>
      <Dot at={[30, -12, 4]} />
      <Box x={56} y={-34} w={8} d={68} h={62} />
      <Dot at={[96, -12, 4]} />
      <Label at={[-20, 70, -25]} hand>blocked</Label>
      <Label at={[100, -30, -30]}>allowed</Label>
    </Frame>
  );
}

export function OwnershipFrame() {
  return (
    <Frame label="A database, an API and a React screen stacked into one system, with Atlas beside it" oy={170}>
      <Box x={-55} y={-55} w={110} d={110} h={26} />
      <Box x={-55} y={-55} z={34} w={110} d={110} h={26} />
      <Box x={-55} y={-55} z={68} w={110} d={110} h={26} tone="data" />
      <Label at={[72, -55, 13]} anchor="start">Database</Label>
      <Label at={[72, -55, 47]} anchor="start">API</Label>
      <Label at={[72, -55, 81]} anchor="start">React screen</Label>
      <Box x={-150} y={30} w={40} d={40} h={30} tone="warn" />
      <Line from={[-130, 50, 30]} to={[-40, 55, 47]} className="lane lane-dash" />
      <Label at={[-110, 80, -28]}>Atlas</Label>
    </Frame>
  );
}

export function NextFrame() {
  const heights = [
    [30, 52, 24, 40],
    [44, 20, 62, 28],
    [26, 48, 34, 56],
    [58, 30, 42, 22],
  ];
  const blocks = [];
  for (let s = 0; s <= 6; s++)
    for (let i = 0; i < 4; i++) {
      const j = s - i;
      if (j < 0 || j > 3) continue;
      const unfinished = i === 2 && j === 1;
      blocks.push(
        <Box
          key={`${i}-${j}`}
          x={-112 + i * 56}
          y={-112 + j * 56}
          w={38}
          d={38}
          h={unfinished ? 70 : heights[i][j]}
          tone={unfinished ? "warn" : "build"}
          dashed={unfinished}
        />,
      );
    }
  return (
    <Frame label="A city blueprint of finished blocks with one block left unfinished" oy={150}>
      {blocks}
      <Label at={[86, -87, 125]} hand>next</Label>
    </Frame>
  );
}
