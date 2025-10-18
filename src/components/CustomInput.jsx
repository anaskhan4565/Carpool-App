import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import EyeIcon from '../../assets/images/EyeIcon.svg';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const CustomInput = ({
    label,
    labelColor,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    showEyeIcon = false,
    startIcon: StartIcon,
    marginBottom = 15,
    onFocus,
    onBlur,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(secureTextEntry ? false : true);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(prevState => !prevState);
    };

    return (
        <View style={[styles.container, { marginBottom: marginBottom }]}>

            <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
            <View style={[styles.inputContainer, isFocused && styles.inputFocused]}>

                {StartIcon && <StartIcon width={wp(6)} height={wp(6)} style={styles.startIcon} />}

           
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => {
                        setIsFocused(true);
                        if (onFocus) onFocus();
                    }}
                    onBlur={() => {
                        setIsFocused(false);
                        if (onBlur) onBlur();
                    }}
                    placeholderTextColor={colors.lightGrey}
                    secureTextEntry={secureTextEntry && !isPasswordVisible}
                />


                {showEyeIcon && secureTextEntry && (
                    <TouchableOpacity onPress={togglePasswordVisibility} style={styles.eyeIconContainer}>
                        <EyeIcon width={24} height={24} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',

    },
    label: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        color: colors.black,
        marginBottom: 5,
    },
    inputContainer: {
        width: '100%',
        height: hp(7.3),
        backgroundColor: colors.textInputGrey,
        borderRadius: 8,
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    inputFocused: {
        borderWidth: 1,
        borderColor: colors.darkCyan,
        backgroundColor: colors.extraLightCyan,
    },
    startIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
    eyeIconContainer: {
        padding: 10,
    },
});

export default CustomInput;
