/**
 * A short band of blur behind a caption: strongest at the very bottom and
 * fading out upward in steps, so only the strip under the words is softened.
 */
export function ProgressiveBlur() {
  return (
    <span aria-hidden className="absolute inset-0">
      <span className="absolute inset-0 backdrop-blur-[1px] [mask-image:linear-gradient(to_top,black_0%,black_60%,transparent_100%)]" />
      <span className="absolute inset-0 backdrop-blur-[3px] [mask-image:linear-gradient(to_top,black_0%,black_40%,transparent_75%)]" />
      <span className="absolute inset-0 backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_0%,black_20%,transparent_50%)]" />
      <span className="absolute inset-0 backdrop-blur-[10px] [mask-image:linear-gradient(to_top,black_0%,transparent_30%)]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
    </span>
  );
}
