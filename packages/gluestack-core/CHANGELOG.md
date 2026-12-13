# @gluestack-ui/core

## 5.0.17

### Patch Changes

- 151176e: Fix Radio.web focus/blur handler composition by replacing the comma operator with `composeEventHandlers(handleFocus, focusProps.onFocus)` and `composeEventHandlers(handleBlur, focusProps.onBlur)`, so internal focus state updates and Oxc JSX transforms succeed.

## 5.0.16

### Patch Changes

- cff11ed: Fix two small bugs in core
  - Checkbox group: the disabled prop was written under the key `' aria-disabled'` (with a leading space), so a disabled `CheckboxGroup` never set `aria-disabled` on the rendered element. Removed the stray space so the attribute is applied. This brings it in line with the radio, switch, button and checkbox hooks, which all use the un-spaced `'aria-disabled'` key.
  - Accordion: the `Accordion.TitleText` `displayName` was misspelled `'Accordion.TtitleText'` (doubled "t"). Corrected it to `'Accordion.TitleText'`.

## 5.0.15

### Patch Changes

- ba32fb0: Stable v5 release
- Updated dependencies [ba32fb0]
  - @gluestack-ui/utils@5.0.6

## 3.0.12

### Patch Changes

- fix: fixed actionsheet stale state while closing through drag

## 3.0.11

### Patch Changes

- fix: added initialwindowmetrics to safeareaprovider

## 3.0.10

### Patch Changes

- chore: added react-native-safe-area-context to peer deps

## 3.0.9

### Patch Changes

- fix: fixed icon component fill isssues

## 3.0.8

### Patch Changes

- chore: removed dependencies and and added to peer deps

## 3.0.7

### Patch Changes

- fix: fixed safe-area issue in toast

## 3.0.6

### Patch Changes

- chore: version bump

## 3.0.2

### Patch Changes

- chore: re release
- Updated dependencies
  - @gluestack-ui/utils@3.0.2

## 3.0.0

### Patch Changes

- 292f5a3: chore: test
- 3f65e0b: chore: test
- 948a342: chore: test

## 3.0.0-alpha.4

### Patch Changes

- 292f5a3: chore: test

## 3.0.0-alpha.3

### Patch Changes

- 948a342: chore: test

## 3.0.0

### Patch Changes

- 45eca19: chore: test
- bd5efa7: chore: test
- chore: test

## 3.0.0

### Patch Changes

- chore: changed utils dependency to alpha version

## 1.2.10

### Patch Changes

- fix image not working with require

## 1.2.7

### Patch Changes

- resolved image types

## 1.2.7

### Patch Changes

- bd7a48d: chore:test

## 1.2.6

### Patch Changes

- added barrel packages
- Updated dependencies
  - @gluestack-ui/utils@1.0.20

## 1.2.5

### Patch Changes

- created the barrel files
- Updated dependencies
  - @gluestack-ui/utils@1.0.19

## 1.2.4

### Patch Changes

- add the react native imports

## 1.2.3

### Patch Changes

- change node back to bundler

## 1.2.2

### Patch Changes

- put type versions back

## 1.2.1

### Patch Changes

- change to bundler

## 1.1.0

### Minor Changes

## 1.0.9

### Patch Changes

- fix: added expo/html-elements and react-native-safe-area-context to transpile packages in ui-next-adapter
- Updated dependencies
  - @gluestack-ui/utils@0.1.16

## 1.0.8

### Patch Changes

- chore: implemented changesets on packages

## 1.0.7

### Patch Changes

- feat: implemented changeset on packages
- Updated dependencies
  - @gluestack-ui/utils@0.1.15
