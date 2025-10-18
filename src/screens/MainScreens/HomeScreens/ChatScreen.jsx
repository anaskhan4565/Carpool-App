import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Platform,
    StatusBar,
    KeyboardAvoidingView,
    Image,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { launchImageLibrary } from 'react-native-image-picker';

// Constants
import colors from '../../../../assets/constants/colors';
import fonts from '../../../../assets/constants/fonts';

// Icons
import LeftArrowIcon from '../../../../assets/images/LeftArrowIcon.svg';
import MicroPhoneIcon from '../../../../assets/images/MicroPhoneIcon.svg';
import SendIcon from '../../../../assets/images/SendIcon.svg';
import GalleryIcon from '../../../../assets/images/GalleryIcon.svg';
import PhoneIconGrey from '../../../../assets/images/PhoneIconGrey.svg';

const ChatScreen = () => {
    const navigation = useNavigation();
    const [message, setMessage] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const scrollViewRef = useRef(null);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: 'Hello, I am on my way',
            isReceived: true,
            time: '09:00'
        },
        {
            id: 2,
            text: 'Alright. I would be expecting you',
            isReceived: false,
            time: '09:10'
        },
        {
            id: 3,
            text: 'I have arrived',
            isReceived: true,
            time: '09:41'
        }
    ]);

    const sendMessage = () => {
        if (message.trim()) {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const timeString = `${hours}:${minutes}`;

            const newMessage = {
                id: messages.length + 1,
                text: message.trim(),
                isReceived: false,
                time: timeString
            };

            setMessages([...messages, newMessage]);
            setMessage('');
        }
    };

    // Scroll to bottom when messages change
    useEffect(() => {
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollToEnd({ animated: true });
        }
    }, [messages]);

    const openImagePicker = () => {
        const options = {
            mediaType: 'photo',
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('Image picker error: ', response.error);
                Alert.alert('Error', 'There was an error selecting the image');
            } else if (response.assets && response.assets.length > 0) {
                const selectedAsset = response.assets[0];
                setSelectedImage(selectedAsset.uri);

                // Add image as a message
                const now = new Date();
                const hours = now.getHours().toString().padStart(2, '0');
                const minutes = now.getMinutes().toString().padStart(2, '0');
                const timeString = `${hours}:${minutes}`;

                const newImageMessage = {
                    id: messages.length + 1,
                    imageUri: selectedAsset.uri,
                    isReceived: false,
                    time: timeString
                };

                setMessages([...messages, newImageMessage]);

                // Clear the selected image state since it's now in messages
                setTimeout(() => {
                    setSelectedImage(null);
                }, 300);

                // Here you would typically handle uploading the image
                console.log('Selected image: ', selectedAsset.uri);
            }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <LeftArrowIcon width={wp(11)} height={hp(5)} />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Thomas Webb</Text>

                <TouchableOpacity style={styles.callButton}>
                    <PhoneIconGrey width={wp(11)} height={hp(5)} />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <ScrollView
                    ref={scrollViewRef}
                    style={styles.messagesContainer}
                    contentContainerStyle={styles.messagesContent}
                    showsVerticalScrollIndicator={false}
                >
                    {messages.map((msg) => (
                        <View key={msg.id} style={[
                            styles.messageWrapper,
                            msg.isReceived ? styles.receivedWrapper : styles.sentWrapper
                        ]}>
                            <View style={[
                                styles.messageBubble,
                                msg.isReceived ? styles.receivedBubble : styles.sentBubble,
                                msg.imageUri ? styles.imageBubble : null
                            ]}>
                                {msg.imageUri ? (
                                    <Image source={{ uri: msg.imageUri }} style={styles.imagePreview} />
                                ) : (
                                    <Text style={styles.messageText}>
                                        {msg.text}
                                    </Text>
                                )}
                            </View>
                            <Text style={styles.messageTime}>{msg.time}</Text>
                        </View>
                    ))}
                </ScrollView>

                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Type your message"
                            placeholderTextColor={colors.lightGrey}
                            value={message}
                            onChangeText={setMessage}
                            multiline
                        />
                        <TouchableOpacity style={styles.galleryButton} onPress={openImagePicker}>
                            <GalleryIcon width={wp(6)} height={hp(3)} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={message.trim() ? sendMessage : null}
                    >
                        {message.trim() ? (
                            <SendIcon width={wp(6)} height={hp(3)} />
                        ) : (
                            <MicroPhoneIcon width={wp(6)} height={hp(3)} />
                        )}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: wp(4),
        paddingVertical: hp(1.5),
        borderBottomColor: colors.textInputGrey,
        backgroundColor: colors.white,
    },
    backButton: {
        padding: wp(2),
    },
    headerTitle: {
        fontSize: wp(5),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    callButton: {
        padding: wp(2),
    },
    messagesContainer: {
        flex: 1,
        paddingHorizontal: wp(4),
    },
    messagesContent: {
        paddingTop: hp(2),
        paddingBottom: hp(2),
    },
    messageWrapper: {
        maxWidth: '70%',
        marginBottom: hp(1.5),
    },
    receivedWrapper: {
        alignSelf: 'flex-start',
    },
    sentWrapper: {
        alignSelf: 'flex-end',
    },
    messageBubble: {
        padding: wp(4),
        borderRadius: wp(4),
        marginBottom: hp(0.5),
    },
    receivedBubble: {
        backgroundColor: colors.textInputGrey,
        borderTopLeftRadius: wp(1),
    },
    sentBubble: {
        backgroundColor: colors.darkCyan,
        borderTopRightRadius: wp(1),
    },
    messageText: {
        fontSize: wp(4),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
    messageTime: {
        fontSize: wp(3),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        alignSelf: 'flex-end',
        marginRight: wp(2),
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp(4),
        paddingVertical: hp(1.5),
        borderTopColor: colors.textInputGrey,
        backgroundColor: colors.white,
        width: wp(96),
        marginBottom: Platform.OS === 'android' ? hp(3) : hp(1),
    },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.textInputGrey,
        borderRadius: wp(4),
        paddingRight: wp(2),
    },
    input: {
        flex: 1,
        height: hp(7.3),
        paddingHorizontal: wp(4),
        fontSize: wp(4),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
        textAlignVertical: 'center',
        ...Platform.select({
            ios: {
                paddingTop: hp(2),
                paddingBottom: hp(2),
            },
            android: {
                includeFontPadding: false,
                paddingVertical: 0
            }
        })
    },
    galleryButton: {
        padding: wp(1),
    },
    iconButton: {
        marginLeft: wp(5),
    },
    imagePreview: {
        width: wp(50),
        height: wp(50),
        borderRadius: wp(3),
    },
    imageBubble: {
        padding: wp(2),
    },
});

export default ChatScreen; 