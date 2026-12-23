import React, { forwardRef, useMemo } from 'react';
import { NativeSyntheticEvent, Platform, TextInputKeyPressEventData } from 'react-native';
import { useFormControl } from '../../form-control/creator';
import { useInput } from './InputContext';
import { mergeRefs } from '@gluestack-ui/utils/common';

export interface InputProps {
  children?: React.ReactNode;
  name?: string;
  type?: string;
  onKeyPress?: (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => void;
  editable?: boolean;
  disabled?: boolean;
  secureTextEntry?: boolean;
  id?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  accessibilityLabel?: string;
  onFocus?: (e: any) => void;
  onBlur?: (e: any) => void;
  [key: string]: any;
}


export const Input = (StyledInput: any) =>
  forwardRef<any, InputProps>(
    (
      {
        children,
        onKeyPress,
        name,
        type = 'text',
        accessibilityLabel,
        'aria-label': ariaLabel = accessibilityLabel ?? 'Input Field',
        secureTextEntry,
        editable,
        disabled,
        ...props
      },
      ref
    ) => {
      const {
        isDisabled,
        isReadOnly,
        isFocused,
        isInvalid,
        setIsFocused,
        isHovered,
        isFocusVisible,
        inputFieldRef,
        isRequired,
      } = useInput('InputContext');

      const inputProps = useFormControl({
        isDisabled: props.isDisabled || disabled,
        isInvalid: props.isInvalid,
        isReadOnly: props.isReadOnly,
        isRequired: props.isRequired,
        id: props.id,
      });

      const handleFocus = (focusState: boolean, callback: any) => {
        setIsFocused(focusState);
        callback();
      };

      const mergedRef = mergeRefs([ref, inputFieldRef]);

      const editableProp = useMemo(() => {
        if (editable !== undefined) {
          return editable;
        } else {
          return !(isDisabled || inputProps.isDisabled || isReadOnly);
        }
      }, [isDisabled, inputProps.isDisabled, isReadOnly, editable]);

      return (
        <StyledInput
          {...props}
          name={name}
          type={type}
          states={{
            focus: isFocused,
            invalid: isInvalid,
            readonly: isReadOnly,
            required: isRequired,
            hover: isHovered,
            focusVisible: isFocusVisible,
            disabled: isDisabled || inputProps.isDisabled,
          }}
          // data attributes for uniwind
          data-focus={isFocused ? 'true' : 'false'}
          data-invalid={isInvalid ? 'true' : 'false'}
          data-readonly={isReadOnly ? 'true' : 'false'}
          data-required={isRequired ? 'true' : 'false'}
          data-hover={isHovered ? 'true' : 'false'}
          data-focus-visible={isFocusVisible ? 'true' : 'false'}
          data-disabled={isDisabled || inputProps.isDisabled ? 'true' : 'false'}
          // data attributes for nativewind
          dataSet={{
            focus: isFocused ? 'true' : 'false',
            invalid: isInvalid ? 'true' : 'false',
            readonly: isReadOnly ? 'true' : 'false',
            required: isRequired ? 'true' : 'false',
            hover: isHovered ? 'true' : 'false',
            focusVisible: isFocusVisible ? 'true' : 'false',
            disabled: isDisabled || inputProps.isDisabled ? 'true' : 'false',
          }}
          disabled={isDisabled || inputProps.isDisabled}
          secureTextEntry={secureTextEntry || type === 'password'}
          accessible
          aria-label={ariaLabel}
          aria-required={isRequired || inputProps.isRequired}
          aria-invalid={isInvalid || inputProps.isInvalid}
          aria-disabled={isDisabled || inputProps.isDisabled}
          aria-selected={Platform.OS !== 'web' ? isFocused : undefined}
          // ios accessibility
          accessibilityElementsHidden={isDisabled || inputProps.isDisabled}
          readOnly={!editableProp}
          onKeyPress={(e: any) => {
            e.persist?.();
            onKeyPress && onKeyPress(e);
          }}
          onFocus={(e: any) => {
            handleFocus(true, props?.onFocus ? () => props?.onFocus(e) : () => {});
          }}
          onBlur={(e: any) => {
            handleFocus(false, props?.onBlur ? () => props?.onBlur(e) : () => {});
          }}
          ref={mergedRef}
        >
          {children}
        </StyledInput>
      );
    }
  );
