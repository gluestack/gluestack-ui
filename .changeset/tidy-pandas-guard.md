---
'@gluestack-ui/utils': patch
---

Guard `deepMergeObjects` against prototype pollution by skipping `__proto__`, `constructor`, and `prototype` keys at every level.
