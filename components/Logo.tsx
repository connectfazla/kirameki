// Kirameki wordmark (green serif + gold lotus). The source art is dark-on-transparent,
// so on dark backgrounds we render a white version via filter.
export function Logo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.png"
      alt="Kirameki"
      width={512}
      height={212}
      className={`w-auto object-contain transition-[filter] duration-300 ${
        light ? "[filter:brightness(0)_invert(1)]" : ""
      } ${className}`}
    />
  );
}
