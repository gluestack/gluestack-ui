import React from 'react';
import { StyleSheet } from 'react-native';
import { cardStyle } from './styles';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

type ICardProps = React.ComponentPropsWithoutRef<'div'> & 
  VariantProps<typeof cardStyle> & { 
    className?: string;
    size?: 'default' | 'sm';
  };

const Card = React.forwardRef<HTMLDivElement, ICardProps>(function Card(
  { className, size = 'default', style, ...props },
  ref
) {
  return (
    <div
      className={cardStyle({ size, class: className })}
      style={StyleSheet.flatten(style)}
      {...props}
      ref={ref}
    />
  );
});

Card.displayName = 'Card';

export { Card };
