import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** False during pre-rendering and hydration, true afterwards. For browser-only values (dates, time zones). */
export const useIsClient = () => useSyncExternalStore(noopSubscribe, () => true, () => false);
