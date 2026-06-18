import { useState, useEffect } from 'react';

const TOAST_LIMIT = 1;

let count = 0;
function generateId() {
  count = (count + 1) % Number.MAX_VALUE;
  return count.toString();
}

const toastStore = {
  state: { toasts: [] },
  listeners: [],
  getState: () => toastStore.state,
  setState: (nextState) => {
    toastStore.state =
      typeof nextState === 'function'
        ? nextState(toastStore.state)
        : { ...toastStore.state, ...nextState };
    toastStore.listeners.forEach((l) => l(toastStore.state));
  },
  subscribe: (listener) => {
    toastStore.listeners.push(listener);
    return () => {
      toastStore.listeners = toastStore.listeners.filter((l) => l !== listener);
    };
  },
};

export const toast = (props) => {
  const id = generateId();

  const dismiss = () =>
    toastStore.setState((s) => ({ ...s, toasts: s.toasts.filter((t) => t.id !== id) }));

  toastStore.setState((s) => ({
    ...s,
    toasts: [{ ...props, id, dismiss }, ...s.toasts].slice(0, TOAST_LIMIT),
  }));

  return { id, dismiss };
};

export function useToast() {
  const [state, setState] = useState(toastStore.getState());

  useEffect(() => toastStore.subscribe(setState), []);

  useEffect(() => {
    const timeouts = state.toasts.map((t) => {
      if (t.duration === Infinity) return null;
      return setTimeout(() => t.dismiss(), t.duration || 5000);
    });
    return () => timeouts.forEach((id) => id && clearTimeout(id));
  }, [state.toasts]);

  return { toast, toasts: state.toasts };
}
