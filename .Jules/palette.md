## 2025-01-23 - Accessibility & Safety Improvements
**Learning:** Adding `aria-label` to icon-only buttons (like the notification bell and close buttons) and inputs is critical for screen reader users, especially in a monolithic app where context might be lost.
**Action:** Always check for `aria-label` on buttons that use emojis or non-text content.

**Learning:** Destructive actions (delete) were accessible via a single click, posing a risk of data loss.
**Action:** Implementing `window.confirm` is a lightweight, dependency-free way to add safety to these actions without over-engineering a custom modal.
