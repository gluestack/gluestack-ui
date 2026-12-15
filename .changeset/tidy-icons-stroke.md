---
'@gluestack-ui/core': patch
---

Fix createIcon cloning paths with stroke="" which caused react-native-svg invalid color warnings. Paths without a stroke now get stroke undefined.
