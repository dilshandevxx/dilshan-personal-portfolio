const letterS = "M7 70L13 54C25 58 37 51 32 47C28 44 2 57 0 39C-2 24 20 2 35 3C45 3 48 11 49 23L33 29C31 19 16 29 19 34C22 38 46 26 52 40C59 59 26 79 7 70Z";

// Hand-lettered capitals for the two navigation headers.
export function BrandWordmark({ className }: { className: string }) {
  return (
    <svg
      className={className}
      role="img"
      aria-label="Dilshan Works"
      viewBox="0 0 678 76"
      width="9.4em"
      height="1.2em"
      fill="currentColor"
      fillRule="evenodd"
    >
      {/* DILSHAN */}
      <path d="M2 7C34-3 54 7 54 33C54 58 36 72 5 73ZM23 24L24 51C38 47 40 20 23 24Z" />
      <path d="M58 4L80 6L77 72L57 70Z" />
      <path d="M84 6L105 3L106 54L127 52L129 69L86 73Z" />
      <path d={letterS} transform="translate(127)" />
      <path d="M186 5L205 3L204 29L218 27L220 5L239 7L235 70L216 73L217 46L203 48L202 71L184 69Z" />
      <path d="M239 70L257 6L281 3L297 70L276 73L274 62L261 63L259 73ZM263 47L273 46L268 26Z" />
      <path d="M300 7L318 3L337 35L335 6L353 4L355 69L337 72L318 40L319 71L301 73Z" />
      {/* WORKS */}
      <path d="M375 7L395 3L400 39L407 7L422 5L430 39L434 3L453 6L440 71L420 73L414 46L408 70L388 73Z" />
      <path d="M484 3C521 0 515 71 478 73C441 75 446 6 484 3ZM482 23C471 24 467 54 478 53C489 52 493 22 482 23Z" />
      <path d="M513 7C565-10 578 28 554 46L567 67L549 74L534 50L535 70L516 73ZM533 22L534 37C549 33 547 18 533 22Z" />
      <path d="M572 6L591 3L590 28L605 3L624 9L604 37L624 66L604 73L590 48L591 70L572 72Z" />
      <path d={letterS} transform="translate(622)" />
    </svg>
  );
}
