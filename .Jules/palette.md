# Palette's Journal

## 2024-05-23 - Accessibility First Refactoring
**Learning:** Legacy components often use `div` wrappers with key handlers for forms. Refactoring to semantic `<form>` elements with `onSubmit` handlers immediately improves accessibility (implicit submission) and reduces code complexity (no manual key handling).
**Action:** When auditing forms, prioritize converting `div` wrappers to `<form>` elements before adding ARIA attributes.
