## 2026-01-14 - Accessibility for Icon-Only Buttons
**Learning:** This app relies on HTML entities (`&times;`) and emojis for icons instead of an icon library. These elements are visually distinct but invisible to screen readers without explicit `aria-label` attributes.
**Action:** When adding or modifying icon-only buttons, always pair them with `aria-label` (for screen readers) and `title` (for tooltips) to ensure both accessibility and discoverability.
