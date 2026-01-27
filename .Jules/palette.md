## 2025-05-23 - Icon-Only Buttons Missing Accessible Labels
**Learning:** This codebase frequently uses icon-only buttons (e.g., Notification Bell, Close, Delete) without any text alternatives, making them inaccessible to screen readers.
**Action:** When working on this project, always check icon-only interactive elements and add `aria-label` and `title` attributes, along with visible focus styles (`focus:ring`) for keyboard navigation.
