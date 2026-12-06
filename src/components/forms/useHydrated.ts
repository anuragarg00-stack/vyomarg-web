import * as React from "react";

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

/**
 * False in the server's HTML and until React has taken over the page, then
 * true. The forms keep their submit button off until then. Otherwise the
 * browser could send the form by itself and put what someone typed in the web
 * address.
 */
export function useHydrated(): boolean {
  return React.useSyncExternalStore(subscribe, onClient, onServer);
}
