---
'@gluestack-ui/core': patch
---

Fix Radio.web focus/blur handler composition by replacing the comma operator with `composeEventHandlers(handleFocus, focusProps.onFocus)` and `composeEventHandlers(handleBlur, focusProps.onBlur)`, so internal focus state updates and Oxc JSX transforms succeed.
