<div class="scene h-32 lg:h-40" aria-hidden="true">
  <div class="drift">
    <svg class="leaf" viewBox="14 8 72 100">
      <!-- stem up, as if it just dropped from a branch -->
      <g transform="rotate(180 50 58)">
        <path class="blade" d="M50 12C79 28 83 60 50 90C17 60 21 28 50 12Z" />
        <path d="M50 20V90Q50 98 55 104" />
        <path d="M50 46Q58 42 63 33M50 46Q42 42 37 33" />
        <path d="M50 61Q61 57 68 46M50 61Q39 57 32 46" />
        <path d="M50 76Q59 73 66 62M50 76Q41 73 34 62" />
      </g>
    </svg>
  </div>
  <svg class="chevron" viewBox="0 0 32 18">
    <path class="edge" d="M2 2L16 15L30 2" />
    <path d="M2 2L16 15L30 2" />
  </svg>
</div>

<style>
  .scene {
    position: relative;
    aspect-ratio: 10 / 17;
    perspective: 300px;
  }
  svg {
    position: absolute;
    overflow: visible;
    fill: none;
    stroke: #f5e8f1;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  /* Light lines show on the trees, dark green shows on the fog */
  .blade {
    fill: #163a37;
  }
  .edge {
    stroke: #163a37;
    stroke-width: 6;
  }
  .drift {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
  }
  .leaf {
    top: 8%;
    left: 24%;
    width: 52%;
    transform: rotate(-24deg);
  }
  .chevron {
    bottom: 3%;
    left: 35%;
    width: 30%;
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift {
      animation: drift 8s ease-in-out infinite;
    }
    .leaf {
      animation: tumble 8s ease-in-out infinite;
    }
  }
  /* Swings side to side, dropping through the middle of each swing */
  @keyframes drift {
    0% {
      transform: translate(-16%, -8%);
      opacity: 0;
    }
    12% {
      opacity: 1;
    }
    26% {
      transform: translate(24%, 2%);
    }
    50% {
      transform: translate(-22%, 12%);
    }
    74% {
      transform: translate(18%, 21%);
    }
    88% {
      opacity: 1;
    }
    100% {
      transform: translate(-4%, 31%);
      opacity: 0;
    }
  }
  /* Tips and turns with each swing, showing its face, edge and back */
  @keyframes tumble {
    0% {
      transform: rotateZ(-50deg) rotateX(20deg) rotateY(-25deg);
    }
    26% {
      transform: rotateZ(48deg) rotateX(48deg) rotateY(30deg);
    }
    50% {
      transform: rotateZ(-62deg) rotateX(-35deg) rotateY(150deg);
    }
    74% {
      transform: rotateZ(40deg) rotateX(50deg) rotateY(205deg);
    }
    100% {
      transform: rotateZ(-58deg) rotateX(30deg) rotateY(160deg);
    }
  }
</style>
