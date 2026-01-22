## 2024-05-23 - Icon-Only Button Accessibility
**Learning:** Icon-only buttons (like `&times;` or emojis) are invisible to screen readers without explicit labels.
**Action:** Always add `aria-label` and `title` to icon-only interactive elements.

## 2024-05-23 - Lazy State Initialization for LocalStorage
**Learning:** Initializing state from `localStorage` inside `useEffect` causes "set-state-in-effect" lint errors and double renders, impacting perceived performance (UX).
**Action:** Use lazy state initialization: `useState(() => JSON.parse(localStorage.getItem('key')) || default)`.
