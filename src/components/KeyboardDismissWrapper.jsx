import React from 'react';
import { TouchableWithoutFeedback, Keyboard } from 'react-native';

/**
 * A wrapper component that dismisses the keyboard when tapping outside of text inputs
 * 
 * @param {Object} props - The component props
 * @param {React.ReactNode} props.children - The content to be wrapped
 * @returns {React.ReactNode} The wrapped content
 */
const KeyboardDismissWrapper = ({ children }) => {
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            {children}
        </TouchableWithoutFeedback>
    );
};

export default KeyboardDismissWrapper; 