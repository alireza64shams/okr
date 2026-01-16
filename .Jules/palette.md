# Palette's Journal

## 2024-05-22 - Accessibility in RTL/Persian Interfaces
**Learning:** Icon-only buttons (like `&times;` or emojis) in Persian interfaces require both `aria-label` (with Persian text) for screen readers and `title` attributes for tooltips. Without them, users relying on AT or unfamiliar with the UI icons might struggle. Also, setting `<html lang="fa" dir="rtl">` is foundational for correct text announcement.
**Action:** Always verify `lang` attribute and ensure all non-text interactive elements have descriptive Persian labels.
