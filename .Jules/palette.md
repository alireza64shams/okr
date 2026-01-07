## 2024-05-23 - Accessibility First Approach
**Learning:** The codebase heavily relied on placeholder attributes for input labels, which is an accessibility anti-pattern. However, changing this to visible labels would require significant UI redesign.
**Action:** The pattern of adding aria-label matching the placeholder text (or a descriptive action for buttons) allows for immediate accessibility wins without breaking the existing design system. This should be standard practice for all future input/button additions in this project.
