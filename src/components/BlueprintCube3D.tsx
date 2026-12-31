"use client";

/**
 * Pure-CSS 3D rotating Teal Blueprint wireframe prism with nested orbital rings.
 * Zero WebGL overhead, zero text blur, silky 60fps GPU transform animation.
 */
export function BlueprintCube3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-10 -right-10 sm:top-4 sm:right-4 w-44 h-44 sm:w-56 sm:h-56 opacity-20 hidden lg:flex items-center justify-center z-0"
    >
      {/* Outer tilted orbital ring */}
      <div className="absolute inset-0 rounded-full border border-[#5CD6E0]/25 blueprint-orbit-a">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#5CD6E0] shadow-[0_0_12px_#5CD6E0]" />
      </div>

      {/* Inner amber orbital ring */}
      <div className="absolute inset-5 rounded-full border border-[#F2B84B]/25 blueprint-orbit-b">
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F2B84B] shadow-[0_0_10px_#F2B84B]" />
      </div>

      {/* Rotating 3D wireframe cube */}
      <div className="blueprint-cube-scene">
        <div className="blueprint-cube">
          <div className="blueprint-face blueprint-front" />
          <div className="blueprint-face blueprint-back" />
          <div className="blueprint-face blueprint-right" />
          <div className="blueprint-face blueprint-left" />
          <div className="blueprint-face blueprint-top" />
          <div className="blueprint-face blueprint-bottom" />
        </div>
      </div>

      {/* Soft breathing center core glow */}
      <div className="animate-breathe absolute w-14 h-14 rounded-full bg-[#5CD6E0]/20 shadow-[0_0_44px_12px_rgba(92,214,224,0.28)]" />
    </div>
  );
}
