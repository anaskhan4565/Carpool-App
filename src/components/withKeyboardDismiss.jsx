import React from 'react';
import KeyboardDismissWrapper from './KeyboardDismissWrapper';

/**
 * Higher Order Component that wraps any screen component with KeyboardDismissWrapper
 * This makes it easy to add keyboard dismiss functionality to any screen
 * 
 * @param {React.ComponentType} WrappedComponent - The screen component to wrap
 * @returns {React.FC} - The wrapped component with keyboard dismiss functionality
 */
const withKeyboardDismiss = (WrappedComponent) => {
    const WithKeyboardDismiss = (props) => {
        return (
            <KeyboardDismissWrapper>
                <WrappedComponent {...props} />
            </KeyboardDismissWrapper>
        );
    };

    // Set display name for debugging purposes
    const wrappedComponentName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    WithKeyboardDismiss.displayName = `withKeyboardDismiss(${wrappedComponentName})`;

    return WithKeyboardDismiss;
};

export default withKeyboardDismiss; 