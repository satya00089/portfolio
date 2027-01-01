import { useSyncExternalStore } from "react";

export type AssistantRequestSource = "guide" | "terminal";
export type AssistantRequestLease = Readonly<{
  id: number;
  source: AssistantRequestSource;
}>;

let nextId = 1;
let activeRequest: AssistantRequestLease | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return activeRequest !== null;
}

export function useAssistantRequestBusy() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export function beginAssistantRequest(source: AssistantRequestSource): AssistantRequestLease | null {
  if (activeRequest) return null;
  activeRequest = Object.freeze({ id: nextId++, source });
  notify();
  return activeRequest;
}

export function ownsAssistantRequest(lease: AssistantRequestLease) {
  return activeRequest === lease;
}

export function finishAssistantRequest(lease: AssistantRequestLease) {
  if (activeRequest !== lease) return false;
  activeRequest = null;
  notify();
  return true;
}
