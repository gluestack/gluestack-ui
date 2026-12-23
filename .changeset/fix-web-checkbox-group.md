---
'@gluestack-ui/core': patch
---

Fix `CheckboxGroup` on web: checkboxes in a group now read and update the group value again. The group passed a copy of its state to the items, so `useCheckboxGroupItem` failed and each checkbox fell back to standalone mode.
