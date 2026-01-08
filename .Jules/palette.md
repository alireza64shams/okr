## 2026-01-08 - Accessibility for Custom Charts
**Learning:** Custom visualization components (like progress bars built with divs) are invisible to screen readers without explicit roles.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a descriptive `aria-label` to custom chart components.
