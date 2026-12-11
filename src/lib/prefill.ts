export const PREFILL_EVENT = "portfolio:prefill";

/** Pre-select a service in the contact form and scroll to it. */
export function startProject(service: string) {
  window.dispatchEvent(new CustomEvent<string>(PREFILL_EVENT, { detail: service }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
