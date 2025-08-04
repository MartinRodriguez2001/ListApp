import React, { use, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { useAuth} from '../context/AuthContext';
import { useSelector } from 'react-redux';
import { userService } from '../services/user';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Import RootState from your store file (adjust the path as needed)
import { RootState } from '../store';

// Assets from Figma
const imgBackArrow = "http://localhost:3845/assets/efb529e26a359ecb2707a35735f411d873dc9ff9.svg"; // Back arrow
const imgProfilePicture = "http://localhost:3845/assets/3c0f887acd4fe5f4d26efdf68280bea650c158f9.png"; // Profile picture
const imgChevronRight = "http://localhost:3845/assets/057aa41314120271106b35ad794c53d33db62392.svg"; // Chevron right

// Menu item component
const MenuItem = ({ title, onPress }: { title: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Text style={styles.menuItemText}>{title}</Text>
    <Image source={{ uri: imgChevronRight }} style={styles.chevronIcon} resizeMode="contain" />
  </TouchableOpacity>
);

export default function ProfileScreen() { 
    const userData = useSelector((state: RootState) => state.user.user)
    const {logout} = useAuth()
    
    const handleBackPress = () => {
        console.log('Back pressed');
    };

    const handleChangePassword = () => {
        console.log('Change password');
    }; 


    const handleUploadPicture = () => {
        console.log('Upload picture');
    };

    const handleLogOut = async () => {
    await logout()
    };


    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
                    <Image source={{ uri: imgBackArrow }} style={styles.backIcon} resizeMode="contain" />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <View style={styles.profileImageContainer}>
                        <Image 
                            source={{ uri: imgProfilePicture }} 
                            style={styles.profileImage}
                            resizeMode="cover"
                        />
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.userName}>{userData?.name}</Text>
                        <Text style={styles.userEmail}>{userData?.email}</Text>
                    </View>
                </View>

                {/* Account Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    
                    <View style={styles.menuContainer}>
                        <MenuItem title="Change Password" onPress={handleChangePassword} />
                        <MenuItem title="Upload Profile Picture" onPress={handleUploadPicture} />
                    </View>
                </View>

                {/* Logout Button */}
                <View style={styles.logoutSection}>
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogOut}>
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fcf7f7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 16,
        paddingBottom: 8,
        paddingHorizontal: 16,
    },
    backButton: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backIcon: {
        width: 24,
        height: 24,
        tintColor: '#1a0f0f',
    },
    titleContainer: {
        flex: 1,
        alignItems: 'center',
        paddingRight: 48,
    },
    headerTitle: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 18,
        lineHeight: 23,
        color: '#1a0f0f',
        textAlign: 'center',
    },
    content: {
        flex: 1,
    },
    profileSection: {
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 16,
    },
    profileImageContainer: {
        width: 128,
        height: 128,
        borderRadius: 64,
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    profileInfo: {
        alignItems: 'center',
        gap: 4,
    },
    userName: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 22,
        lineHeight: 28,
        color: '#1a0f0f',
        textAlign: 'center',
    },
    userEmail: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
        color: '#8c5c5c',
        textAlign: 'center',
    },
    section: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
    },
    sectionTitle: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 18,
        lineHeight: 23,
        color: '#1a0f0f',
        marginBottom: 8,
    },
    menuContainer: {
        gap: 0,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 56,
        paddingHorizontal: 0,
    },
    menuItemText: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
        color: '#1a0f0f',
        flex: 1,
    },
    chevronIcon: {
        width: 24,
        height: 24,
        tintColor: '#8c5c5c',
    },
    logoutSection: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginTop: 20,
    },
    logoutButton: {
        backgroundColor: '#f2e8eb',
        borderRadius: 20,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    logoutText: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 14,
        lineHeight: 21,
        color: '#1a0f0f',
        textAlign: 'center',
    },
});