## 2024-05-23 - Accessibility of Icon-Only Buttons
**Learning:** In Vazirmatn font context, icon-only buttons (like &times; for close) are often overlooked. Adding `aria-label` is critical, but also adding a `title` attribute helps mouse users discover the action, especially when the icon is generic (like 'x').
**Action:** Always pair `aria-label` with `title` for icon-only buttons to support both screen readers and mouse hover discovery.
