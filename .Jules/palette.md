## 2024-05-23 - Missing ARIA Labels on Form Inputs
**Learning:** The application consistently uses `placeholder` attributes as the only visual label for inputs, which disappears when the user types. This is a common pattern in the app (Login, Admin Panel) and negatively impacts accessibility and usability.
**Action:** When touching form components, ensure inputs have `aria-label` or visible labels associated with them. For password fields, adding visibility toggles improves usability significantly.
