interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  isYear?: boolean;
}

/**
 * Renders the true verified value immediately in SSR and DOM so fast scrollers,
 * search crawlers, and screen readers never see "0" or "0+".
 */
export function Counter({ value, prefix = "", suffix = "" }: CounterProps) {
  return (
    <span className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
