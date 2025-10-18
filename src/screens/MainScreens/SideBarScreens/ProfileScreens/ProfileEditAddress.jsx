import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import CustomButton from '../../../../components/CustomButton';
import CustomInput from '../../../../components/CustomInput';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileEditAddress = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { addressTitle, addressDetails } = route.params;

    const [editableTitle, setEditableTitle] = useState(addressTitle);
    const [editableDetails, setEditableDetails] = useState(addressDetails);

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Address details" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1, width: '100%' }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <ScrollView
                    contentContainerStyle={{ paddingBottom: hp(15) }}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.inputContainer}>
                        <CustomInput
                            label="Address title"
                            value={editableTitle}
                            onChangeText={setEditableTitle}
                        />

                        <CustomInput
                            label="Details"
                            value={editableDetails}
                            onChangeText={setEditableDetails}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={() => { }} style={styles.deleteButton}>
                    <Text style={styles.deleteText}>Delete address</Text>
                </TouchableOpacity>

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
    inputContainer: {
        marginTop: hp(2),
    },
    buttonContainer: {
        position: 'absolute',
        bottom: Platform.OS === 'android' ? hp(5) : hp(7),
        width: '100%',
        alignSelf: 'center',
    },
    deleteButton: {
        alignItems: 'center',
        marginBottom: hp(2),
    },
    deleteText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: 'red',
    },
});

export default withKeyboardDismiss(ProfileEditAddress);
