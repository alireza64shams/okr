## 2024-05-23 - Accessibility & React Patterns
**Learning:** The application frequently uses icon-only buttons (emojis, HTML entities like `&times;`) without `aria-label` or `title` attributes, making them inaccessible. Additionally, conditional rendering in `OkrModal` was placed before hooks, violating React's Rules of Hooks.
**Action:** Always verify `aria-label` on icon buttons during review. Ensure early returns in components happen *after* all hooks are declared.
