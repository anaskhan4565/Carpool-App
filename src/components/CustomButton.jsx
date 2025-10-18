import React from "react";
import { TouchableOpacity, Text, StyleSheet, Image, ActivityIndicator } from "react-native";
import colors from "../../assets/constants/colors";
import fonts from "../../assets/constants/fonts";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const CustomButton = ({
    text,
    onPress,
    width = '100%',
    height = hp(7.3),
    backgroundColor = colors.darkCyan,
    textColor = "#101010",
    borderRadius = 10,
    image,
    imageWidth = 24,
    imageHeight = 24,
    isLoading = false
}) => {
    return (
        <TouchableOpacity
            style={[styles.button, { width, height, backgroundColor, borderRadius }]}
            onPress={onPress}
            disabled={isLoading}
        >
            {isLoading ? (
                <ActivityIndicator size="small" color={textColor} />
            ) : (
                <>
                    <Text style={[styles.buttonText, { color: textColor }]}>{text}</Text>
                    {image && (
                        <Image
                            source={image}
                            style={[styles.image, { width: imageWidth, height: imageHeight }]}
                            resizeMode="contain"
                        />
                    )}
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        // shadowOffset: { width: 0, height: 1 },
        // shadowOpacity: 0.4,
        // shadowRadius: 2,
        // elevation: 5,
        paddingHorizontal: 10,
    },
    buttonText: {
        fontSize: hp(1.9),
        // fontWeight: "bold",
        marginRight: 8,
        paddingHorizontal: 5,
        fontFamily: fonts.UrbanistSemiBold,
    },
    image: {

    },
});

export default CustomButton;
