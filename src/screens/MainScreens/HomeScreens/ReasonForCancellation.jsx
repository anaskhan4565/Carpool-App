import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Constants
import colors from '../../../../assets/constants/colors';
import fonts from '../../../../assets/constants/fonts';
import screens from '../../../../assets/constants/screens';

// Components
import CustomButton from '../../../components/CustomButton';
import TitleHeader from '../../../components/TitleHeader';

const ReasonForCancellation = ({ navigation }) => {
    const [selectedReason, setSelectedReason] = useState('Long waiting time');

    const reasons = [
        'Long waiting time',
        'Unable to contact driver',
        'Driver asked me to cancel',
        'Wrong request',
        'Too pricey',
        'Wrong pickup location'
    ];

    const handleReasonSelect = (reason) => {
        setSelectedReason(reason);
    };

    const handleCancel = () => {
        navigation.navigate(screens.HomePage);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TitleHeader title="Cancel trip" />
            </View>


            <View style={styles.content}>
                <Text style={styles.subtitle}>
                    Please select the reason for cancelling
                </Text>

                <View style={styles.reasonList}>
                    {reasons.map((reason, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.reasonItem}
                            onPress={() => handleReasonSelect(reason)}
                        >
                            <View style={[
                                styles.checkbox,
                                selectedReason === reason && styles.checkboxSelected
                            ]}>
                                {selectedReason === reason && (
                                    <Text style={styles.checkmark}>✓</Text>
                                )}
                            </View>
                            <Text style={styles.reasonText}>{reason}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.footer}>
                <CustomButton
                    text="Cancel Trip"
                    onPress={handleCancel}
                    backgroundColor={colors.darkCyan}
                    textColor={colors.black}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: wp(5),

    },
    backButton: {
        padding: wp(2),
    },
    backButtonText: {
        fontSize: hp(3),
        color: colors.black,
    },
    headerTitle: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    emptySpace: {
        width: wp(10),
    },
    content: {
        flex: 1,
        paddingHorizontal: wp(5),
        paddingTop: hp(2),
    },
    subtitle: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginBottom: hp(3),
        textAlign: "center",
    },
    reasonList: {
        marginTop: hp(2),
    },
    reasonItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),

    },
    checkbox: {
        width: wp(6),
        height: wp(6),
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#8C919E',
        marginRight: wp(3),
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: "#04CFD91A",
        borderColor: colors.darkCyan,
    },
    checkmark: {
        color: colors.darkCyan,
        fontSize: hp(1.5),
    },
    reasonText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        color: colors.black,
        marginLeft: wp(2),
    },
    footer: {
        paddingHorizontal: wp(5),
        paddingBottom: hp(2),
        paddingTop: hp(1),
    },
});

export default ReasonForCancellation; 