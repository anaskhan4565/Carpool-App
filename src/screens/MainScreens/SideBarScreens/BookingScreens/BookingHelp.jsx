import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';


import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';


const journeyIssues = [
    { id: '1', title: 'My driver was rude' },
    { id: '2', title: 'Ride did not happen' },
    { id: '3', title: 'Recovering a lost item' },
    { id: '4', title: 'I felt unsafe during the ride' },
    { id: '5', title: 'I was charged twice for the ride' },
    { id: '6', title: 'Driver took a poor route' },
    { id: '7', title: 'Price higher than stated' },
    { id: '8', title: 'Other' },
];

const BookingHelp = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <LeftArrowIcon style={styles.backIcon} />
                </TouchableOpacity>
            </View>

            <Text style={styles.screenTitle}>Journey Issues</Text>
            <Text style={styles.description}>
                Browse common trip-related issues and get in touch with our support team below.
            </Text>

            {/* Issue List */}
            <FlatList
                data={journeyIssues}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.issueItem} onPress={() => alert(`Selected: ${item.title}`)}>
                        <Text style={styles.issueText}>{item.title}</Text>
                        <Image source={require('../../../../../assets/images/RightArrow.png')} style={styles.arrowIcon} />
                    </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },

    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginTop: Platform.OS === 'ios' ? hp(4) : hp(6),
        marginBottom: hp(2),
    },

    backButton: {
        position: 'absolute',
        left: wp(0),
    },

    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },

    screenTitle: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(4),
    },

    description: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginTop: hp(2),
        marginBottom: hp(2),
    },

    issueItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(2),
        borderBottomWidth: 1,
        borderBottomColor:"#E0E0E0",
    },

    issueText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },

    arrowIcon: {
        width: wp(4),
        height: wp(4),
        resizeMode: 'contain',
        tintColor: colors.lightGrey,
    },
});

export default BookingHelp;
