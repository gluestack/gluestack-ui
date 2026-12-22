/**
 * Regression test for the color-mode listener leak: useColorMode must
 * return the unsubscribe function from its effect so the listener is
 * removed on unmount instead of accumulating in eventsCallbacks.
 */

const mockSetCurrentColorMode = jest.fn();
let mockEffect;

jest.mock('react', () => ({
  useState: (initial) => [initial, mockSetCurrentColorMode],
  useEffect: (effect) => {
    mockEffect = effect;
  },
}));

const { useColorMode } = require('../src/hooks/useColorMode');
const { set } = require('../src/core/colorMode');

describe('useColorMode listener cleanup', () => {
  beforeEach(() => {
    mockSetCurrentColorMode.mockClear();
    mockEffect = undefined;
  });

  it('removes the color-mode listener when the effect cleanup runs', () => {
    useColorMode();
    const cleanup = mockEffect();

    expect(typeof cleanup).toBe('function');

    set('dark');
    expect(mockSetCurrentColorMode).toHaveBeenCalledTimes(1);
    expect(mockSetCurrentColorMode).toHaveBeenCalledWith('dark');

    cleanup();
    set('light');
    expect(mockSetCurrentColorMode).toHaveBeenCalledTimes(1);
  });

  it('does not accumulate listeners across mount and unmount cycles', () => {
    for (let i = 0; i < 5; i++) {
      useColorMode();
      const cleanup = mockEffect();
      cleanup();
    }

    set('dark');
    expect(mockSetCurrentColorMode).not.toHaveBeenCalled();
  });
});
