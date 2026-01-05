## 2024-05-23 - Semantic Progress Bars & Accessible Controls
**Learning:** Adding `role="progressbar"` and related ARIA attributes (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-label`) transforms purely visual div-based charts into fully accessible components for screen readers without changing the visual design. This is crucial for dashboard widgets like "Department Chart" which were previously invisible to assistive technology.
**Action:** Always wrap custom div-based visualization components with appropriate ARIA roles and labels, rather than relying solely on visual cues.
