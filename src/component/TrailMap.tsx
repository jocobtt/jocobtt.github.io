// A topographic map of the career so far. The contour lines are computed at build
// time from a few hills (marching squares), so no JavaScript ships to the browser.

const W = 1000
const H = 400

// Positions are fractions of the map. The last stop sits on the summit.
const stops = [
  { year: '2019', place: 'SAS', x: 0.1, y: 0.73 },
  { year: '2021', place: 'Collibra', x: 0.34, y: 0.62 },
  { year: '2023', place: 'Booz Allen', x: 0.58, y: 0.56 },
  { year: '2026', place: 'Seekr', x: 0.83, y: 0.3 },
]

const route = 'M100 292 C170 300 230 236 340 248 S480 262 580 224 S720 210 830 120'

// [x, y, height, spread]
const hills = [
  [830, 120, 1, 210],
  [250, 40, 0.55, 140],
  [560, 420, 0.5, 150],
  [40, 400, 0.3, 130],
]

function elevation(x: number, y: number) {
  const base = hills.reduce(
    (sum, [hx, hy, height, spread]) =>
      sum + height * Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / spread ** 2),
    0,
  )
  // Small ripples so the lines read as terrain rather than circles
  return base + 0.028 * Math.sin(x / 47 + y / 83) + 0.022 * Math.cos(y / 31 - x / 71)
}

function contour(level: number, step = 12.5) {
  let d = ''
  for (let x = 0; x < W; x += step) {
    for (let y = 0; y < H; y += step) {
      const corners = [
        [x, y],
        [x + step, y],
        [x + step, y + step],
        [x, y + step],
      ]
      const heights = corners.map(([cx, cy]) => elevation(cx, cy) - level)
      const crossings: string[] = []
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        if (heights[i] > 0 === heights[j] > 0) continue
        const t = heights[i] / (heights[i] - heights[j])
        const px = corners[i][0] + t * (corners[j][0] - corners[i][0])
        const py = corners[i][1] + t * (corners[j][1] - corners[i][1])
        crossings.push(`${Math.round(px)} ${Math.round(py)}`)
      }
      for (let i = 0; i + 1 < crossings.length; i += 2) d += `M${crossings[i]}L${crossings[i + 1]}`
    }
  }
  return d
}

const contours = Array.from({ length: 16 }, (_, i) => contour(0.08 + i * 0.065))

export default function TrailMap() {
  return (
    <div className="relative h-72 sm:h-96 border-b-4 border-brand overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        fill="none"
        strokeLinecap="round"
      >
        {contours.map((d, i) => (
          <path
            key={i}
            d={d}
            className="stroke-contour"
            // Every fifth line is heavier, as on a real map
            strokeWidth={i % 5 === 4 ? 1.8 : 0.8}
            strokeOpacity={i % 5 === 4 ? 0.75 : 0.45}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d={route} className="stroke-route" strokeWidth={3} strokeDasharray="9 8" vectorEffect="non-scaling-stroke" />
      </svg>

      <ol aria-label="Career so far">
        {stops.map(({ year, place, x, y }, i) => (
          <li
            key={place}
            className="absolute -translate-x-1/2 -translate-y-2.5 flex flex-col items-center text-center"
            style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
          >
            <span
              className={`block size-5 rounded-full border-[3px] border-brand ${
                i === stops.length - 1 ? 'bg-route ring-4 ring-route/30' : 'bg-highlight'
              }`}
            />
            <span className="mt-2 rounded bg-paper/90 px-1.5 py-0.5 leading-tight whitespace-nowrap">
              <span className="block text-sm sm:text-base font-extrabold text-brand">{place}</span>
              <span className="block text-xs sm:text-sm text-muted">{year}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
