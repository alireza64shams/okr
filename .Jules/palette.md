## 2024-05-22 - Standardizing Icon-Only Buttons
**Learning:** Icon-only buttons (like 'x' for close or delete) are a common pattern here but consistently lack accessible names, making them invisible to screen readers.
**Action:** Enforce a rule: every icon-only button must have an `aria-label` describing its action (e.g., 'Close', 'Delete item').

## 2024-05-22 - Dead Code vs. Feature Flags
**Learning:** Sometimes "unused" code (like `updateFact`) is actually part of a UI feature (interactive toggles) that was implemented visually but disconnected logically.
**Action:** Before deleting "unused" functions, check if the UI elements they relate to exist. If so, wire them up instead of deleting the logic.
