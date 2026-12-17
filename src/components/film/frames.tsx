import { Box, Frame, Label, Line } from "./iso";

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
