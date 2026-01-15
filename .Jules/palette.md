## 2024-05-23 - Icon-Only Buttons Accessibility
**Learning:** Many interactive elements, specifically "Close" (x) and "Delete" buttons, are implemented using icon-only patterns without textual alternatives. This makes them inaccessible to screen reader users who only hear "multiplication sign" or nothing at all.
**Action:** When implementing icon-only buttons, always include `aria-label` for screen readers and `title` for tooltips to assist all users. Ensure focus indicators are visible for keyboard navigation.
