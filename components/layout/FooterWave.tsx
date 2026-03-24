export function FooterWave() {
  return (
    <div className="relative w-full overflow-hidden leading-[0]" style={{ height: '72px', background: 'white' }}>
      {/* wave shape — fills into footer dark bg */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 w-full h-full"
      >
        <path
          d="M0,40 C180,72 360,8 540,36 C720,64 900,16 1080,40 C1260,64 1380,28 1440,36 L1440,72 L0,72 Z"
          fill="#1E1208"
        />
      </svg>

      {/* decorative text along the wave */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 w-full h-full pointer-events-none"
      >
        <defs>
          <path
            id="wavePath"
            d="M0,40 C180,72 360,8 540,36 C720,64 900,16 1080,40 C1260,64 1380,28 1440,36"
          />
        </defs>
        <text
          fontSize="10"
          fontFamily="'Montserrat', sans-serif"
          fontWeight="700"
          letterSpacing="4"
          fill="#C8973A"
          opacity="0.85"
        >
          <textPath href="#wavePath" startOffset="62%">
            SWEET CRUMBS · BAKERY &amp; PATISSERIE · HANDMADE DAILY ·
          </textPath>
        </text>
      </svg>
    </div>
  );
}
