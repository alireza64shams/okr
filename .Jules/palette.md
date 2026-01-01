## 2024-05-23 - Accessibility First Steps
**Learning:** Adding `aria-label` to icon-only buttons is a critical low-hanging fruit for accessibility in this project. The codebase heavily relies on `placeholder` attributes which is an anti-pattern for accessibility; explicit labels or `aria-label` are needed.
**Action:** In future updates, prioritize auditing all `input` elements for missing labels and all `button` elements with icons for missing descriptions.
