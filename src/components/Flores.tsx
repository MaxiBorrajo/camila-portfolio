// Flores de trazo y pinceladas doradas, dibujadas para este sitio
const flores = [
  [40, 90], [120, 40], [205, 105], [300, 55], [395, 120], [480, 35], [575, 95], [660, 50], [750, 110], [840, 45], [930, 100],
]

export function Flores() {
  return (
    <svg className="flores" viewBox="0 0 980 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {flores.map(([x, y], i) => (
        <g key={x}>
          <path className="tallo" d={`M${x} ${y + 12} Q${x + (i % 2 ? 18 : -18)} ${(y + 220) / 2} ${x + (i % 2 ? -6 : 8)} 220`} />
          <g transform={`translate(${x} ${y}) rotate(${i % 2 ? 10 : -12})`}>
            <path className="petalo" d="M0 14C-20 8-22-14-14-22C-4-16 0-2 0 14Z" />
            <path className="petalo" d="M0 14C20 8 22-14 14-22C4-16 0-2 0 14Z" />
            <path className="petalo" d="M0 14C-10 0-8-20 0-28C8-20 10 0 0 14Z" />
          </g>
          {i % 2 === 0 && <path className="oro" d={`M${x + 30} ${y + 90}q14 -22 30 -44q-4 28 -30 44Z`} />}
        </g>
      ))}
    </svg>
  )
}
