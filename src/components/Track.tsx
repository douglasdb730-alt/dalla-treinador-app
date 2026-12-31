export default function Track() {
  return (
    <svg className="track" viewBox="0 0 500 500" aria-hidden>
      <defs>
        <clipPath id="disc">
          <circle cx="250" cy="250" r="247" />
        </clipPath>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ff1829" />
          <stop offset="1" stopColor="#ff6344" />
        </linearGradient>
      </defs>
      <g clipPath="url(#disc)">
        <path fill="url(#sky)" d="M0 0h500v500H0z" />
        <circle fill="#fff4e9" cx="310" cy="169" r="91" />
        <path
          fill="#cf1822"
          d="M0 194l102-61 74 48 53-18 95 48 120-76 56 36v150H0z"
        />
        <path
          fill="#691821"
          d="M0 136l96 50 48 2 128 55 94-44 44 5 90-50v121H0z"
        />
        <path fill="#151517" d="M0 182l126 35 95 34 100-12 179-40v301H0z" />
        <path
          fill="#ee1425"
          d="M273 249C495 269 12 286 77 506H500C6 319 565 270 273 249"
        />
        <g fill="none" stroke="#fff4e9" strokeWidth="4">
          {[74, 156, 253, 370, 516].map((x, i) => (
            <path
              key={x}
              d={`M273 249 C${495 + i * 17} 269 ${12 - i * 2} ${286 + i * 8} ${x} 506`}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
