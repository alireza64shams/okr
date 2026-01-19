## 2025-10-26 - Safety in destructive actions
**Learning:** Users could accidentally delete Key Results or Dependencies with a single click on an icon-only button.
**Action:** Always wrap destructive actions (delete, remove) in `window.confirm` or a custom modal, especially for complex objects like KRs.

## 2025-10-26 - Critical State Stability
**Learning:** Conditional hooks (early return before `useState`) can cause subtle but critical app crashes.
**Action:** Always ensure `useState` hooks are at the top level and early returns happen *after* hooks, or use conditional rendering in the parent.

## 2025-10-26 - Reviewer Feedback
**Learning:** Code that appears dead (unused definition) might be intended for future use or missing a connection in the UI.
**Action:** Before deleting "dead code", check if it corresponds to a UI element that *should* be interactive but isn't. In this case, `updateFact` was missing a UI trigger.
