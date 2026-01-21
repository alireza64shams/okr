## 2024-05-22 - Accessibility in RTL Apps
**Learning:** In this RTL application (`dir="rtl"`), ensuring icon-only buttons (like the close '×' in modals) have `aria-label` is critical because visual context might be slightly different for users expecting LTR interfaces, but screen readers rely entirely on the label. The placement of the close button on the left (visually) in RTL layout confirms the need for clear accessible names as users navigate.
**Action:** Always verify `aria-label` and `title` on `button` elements that rely on icons or HTML entities, especially in mixed-direction layouts.
