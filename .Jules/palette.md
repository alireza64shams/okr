## 2025-05-23 - Accessibility in Persian Forms
**Learning:** In RTL interfaces like this app, placeholders are often used instead of labels for cleaner design, but this hurts accessibility. Adding `aria-label` with the Persian text ensures screen readers can announce the fields correctly without breaking the visual design.
**Action:** When working with "clean" RTL forms, always ensure `aria-label` mirrors the placeholder text.
