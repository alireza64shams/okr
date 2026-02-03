## 2024-05-22 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The application relies heavily on icon-only buttons (e.g., for notifications, closing modals, deleting items) which lack `aria-label` attributes, rendering them invisible or ambiguous to screen reader users.
**Action:** When using icon-only buttons, strictly enforce the addition of both `aria-label` (for screen readers) and `title` (for mouse hover tooltip) to ensure universal accessibility.
