import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LeftArrowIcon from '../../assets/images/LeftArrowIcon.svg';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';

const TitleHeader = ({ title }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.titleContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <LeftArrowIcon style={styles.backIcon} />
            </TouchableOpacity>
            <Text style={styles.screenTitle}>{title}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: hp(4),
        marginBottom: hp(2),
    },
    backButton: {
        position: 'absolute',
        left: wp(0),
    },
    screenTitle: {
        fontSize: hp(2.3),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        fontWeight: '400',
        textAlign: 'center',
    },
});

export default TitleHeader;
