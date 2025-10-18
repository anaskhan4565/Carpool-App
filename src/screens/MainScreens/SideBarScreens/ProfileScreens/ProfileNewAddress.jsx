import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, KeyboardAvoidingView, ScrollView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import CustomInput from '../../../../components/CustomInput';
import CustomButton from '../../../../components/CustomButton';
import Map from '../../../../../assets/images/Map.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileNewAddress = () => {
    const [addressTitle, setAddressTitle] = useState('');
    const [addressDetails, setAddressDetails] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Add new address" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <ScrollView contentContainerStyle={styles.scrollContainer}>
                        <View style={styles.inputContainer}>
                            <CustomInput
                                label="Address title"
                                value={addressTitle}
                                onChangeText={setAddressTitle}
                                placeholder="Home"
                            />
                            <CustomInput
                                label="Details"
                                value={addressDetails}
                                onChangeText={setAddressDetails}
                                placeholder="2442 NW 64th St, Seattle, WA 98107"
                            />
                        </View>

                        <View style={styles.mapContainer}>
                            <Map width={'100%'} height={hp(20)} />
                        </View>

                        <View style={styles.spacer} />
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>

            <View style={styles.buttonContainer}>
                <CustomButton text="Update address" onPress={() => { }} />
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
    keyboardAvoidView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    inputContainer: {
        marginTop: hp(2),
    },
    mapContainer: {
        marginTop: hp(2),
        borderRadius: wp(2),
        overflow: 'hidden',
    },
    spacer: {
        height: hp(10),
    },
    buttonContainer: {
        position: 'absolute',
        bottom: hp(5),
        width: '100%',
        alignSelf: 'center',
    },
});

export default ProfileNewAddress;
