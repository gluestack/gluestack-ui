---
'gluestack-ui': patch
---

Flatten the `style` prop in the web versions of Box, Card, Center, Grid, GridItem, HStack, VStack, Text and Heading so style arrays (for example the ones FlatList passes to `ListEmptyComponent`) no longer crash React DOM.
