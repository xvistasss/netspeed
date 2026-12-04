type SpeedTestEvent = "speed_test_start" | "speed_test_complete" | "speed_test_error";

/** Queue a low-cardinality speed-test funnel event in the existing GA4 setup. */
export function trackSpeedTestEvent(event: SpeedTestEvent): void {
  if (typeof window === "undefined") return;

  const analyticsWindow = window as Window & {
    gtag?: (command: string, name: string) => void;
  };
  analyticsWindow.gtag?.("event", event);
}
