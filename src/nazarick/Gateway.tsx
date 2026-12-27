import { member } from './court';

export function Gateway({ label }: { label: string }) {
  const kind = member(label).model;
  if (kind === 'warden') return <div className="ice-cracks" />;
  const wheel = kind === 'strategist';
  return (
    <svg
      className={'gate-art ' + kind}
      viewBox="-400 -400 800 800"
      aria-hidden="true"
    >
      {[196, 208, 255, 265].map((r) => (
        <circle key={r} r={r} strokeWidth={r === 208 ? 5 : 1} />
      ))}
      {kind === 'consul' || kind === 'duchess'
        ? Array.from({ length: 24 }, (_, i) => (
            <g key={i} transform={'rotate(' + 15 * i + ')'}>
              {kind === 'consul' ? (
                <path d="M0 38 Q-46 90 -22 176 L-4 204 L-19 189 Q-23 280 20 361 Q58 236 30 192 L12 151 L28 163 Q30 81 0 38 M0 38 L14 308" />
              ) : (
                <path d="M0 40 C-17 160 -94 201 -20 324 Q17 294 26 330 C102 220 0 108 0 40" />
              )}
            </g>
          ))
        : Array.from({ length: 24 }, (_, i) => (
            <g key={i} transform={'rotate(' + 15 * i + ')'}>
              <path d="M0 190 V256 M-12 228 L0 244 L12 228" />
              {wheel ? (
                <path
                  d={'M-10 150 L0 ' + (i % 2 ? 130 : 94) + ' L10 150 L0 170 Z'}
                />
              ) : (
                <path d="M-10 263 L0 295 L10 263" />
              )}
            </g>
          ))}
      {wheel ? (
        <path d="M0 -186 L161 93 H-161 Z M0 186 L161 -93 H-161 Z" />
      ) : kind === 'herald' ? (
        <path
          strokeWidth="9"
          d="M-105 66 L-134 -78 L-56 -16 L0 -125 L56 -16 L134 -78 L105 66 Z M-96 94 H96 M0 -20 L23 11 L0 42 L-23 11 Z"
        />
      ) : null}
    </svg>
  );
}
