## 2024-05-22 - Accessibility in Custom Div-based Charts
**Learning:** This application constructs charts (like `DepartmentChart`) using simple `div` elements with percentage widths. These are invisible to screen readers as "charts" or "progress".
**Action:** Always apply `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the inner or container `div`s of these custom charts to ensure values are announced.
