import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import RightArrow from '../../assets/images/RightArrow.svg';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

const SettingsList = ({ icon, title, textWidth = '90%', details, onPress, hasBottomBorder = true, showRightArrow = true }) => {

    return (
        <TouchableOpacity
            style={[styles.container, !hasBottomBorder && styles.noBorder]}
            onPress={onPress}
        >
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <View style={[styles.textContainer, !icon && styles.fullWidthText, details ? styles.withDetailsPadding : styles.centerAligned]}>
                <Text style={styles.title}>{title}</Text>
                {details && <Text style={[styles.details, { width: textWidth }]}>{details}</Text>}
            </View>

            {showRightArrow && <RightArrow style={styles.rightArrow} />}

        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
    },
    noBorder: {
        borderBottomWidth: 0,
    },
    iconContainer: {
        width: wp(10),
        alignItems: 'center',
        justifyContent: 'center',
    },
    textContainer: {
        flex: 1,
    },
    fullWidthText: {
        marginLeft: 0,
    },
    withDetailsPadding: {
        paddingLeft: wp(2),
    },
    centerAligned: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        fontWeight: '400',
        color: colors.black,
    },
    details: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginTop: hp(0.5),
        width: '80%',
    },
    rightArrow: {
        marginRight: wp(2),
    },
});

export default SettingsList;
