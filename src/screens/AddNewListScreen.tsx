import React, { useState } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Image, 
    TextInput,
    Alert 
} from "react-native";
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { userService } from '../services/user';

const imgCloseIcon = "http://localhost:3845/assets/16d9c0ed2827e62907d2ac17b49c4e59e3a72124.svg"; // Close X icon
const imgDropdownIcon = "http://localhost:3845/assets/f80c70571e4cf8a162ec9d2e6e521c8ac9a38b80.svg"; // Dropdown arrow

const categories = [
    'Groceries',
    'Shopping',
    'Work',
    'Personal',
    'Travel',
    'Health'
];

export default function AddNewListScreen(){
    const navigation = useNavigation<any>();
    const [listName, setListName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [showCategoryPicker, setShowCategoryPicker] = useState(false);
    const { user } = useAuth();

    const handleClose = () => {
        navigation.goBack();
    };

    const handleCreateList = async () => {
        if (!listName.trim()) {
            Alert.alert('Error', 'Please enter a list name');
            return;
        }
        
        if (!selectedCategory) {
            Alert.alert('Error', 'Please select a category');
            return;
        }

        if (!user?.data?.id) {
            Alert.alert('Error', 'Usuario no autenticado');
            return;
        }

        try {
            const data = {
                name: listName,
                category: selectedCategory,
                userId: user.data.id 
            }

            const result = await userService.addNewList(data);
            
            if (result && result.success) {
                navigation.navigate("ListsMain");
            } else {
                Alert.alert('Error', 'No se pudo crear la lista');
            }
        } catch (error) {
            console.error('Error creating list:', error);
            Alert.alert('Error', 'No se pudo crear la lista');
        }
    };

    const handleCategorySelect = (category: string) => {
        setSelectedCategory(category);
        setShowCategoryPicker(false);
    };

    return(
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                    <Image 
                        source={{ uri: imgCloseIcon }} 
                        style={styles.closeIcon}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.headerTitle}>New List</Text>
                </View>
            </View>

            <View style={styles.content}>
                {/* List Name Input */}
                <View style={styles.inputSection}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="List Name"
                        placeholderTextColor="#8c5c5c"
                        value={listName}
                        onChangeText={setListName}
                    />
                </View>

                {/* Default Category Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Default Category</Text>
                    
                    <TouchableOpacity 
                        style={styles.categorySelector}
                        onPress={() => setShowCategoryPicker(!showCategoryPicker)}
                    >
                        <Text style={[
                            styles.categoryText,
                            selectedCategory ? styles.categorySelected : styles.categoryPlaceholder
                        ]}>
                            {selectedCategory || 'Select Category'}
                        </Text>
                        <Image 
                            source={{ uri: imgDropdownIcon }} 
                            style={styles.dropdownIcon}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>

                    {/* Category Options */}
                    {showCategoryPicker && (
                        <View style={styles.categoryOptions}>
                            {categories.map((category) => (
                                <TouchableOpacity
                                    key={category}
                                    style={styles.categoryOption}
                                    onPress={() => handleCategorySelect(category)}
                                >
                                    <Text style={styles.categoryOptionText}>{category}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
            </View>

            {/* Create Button */}
            <View style={styles.bottomSection}>
                <TouchableOpacity 
                    style={styles.createButton}
                    onPress={handleCreateList}
                >
                    <Text style={styles.createButtonText}>Create List</Text>
                </TouchableOpacity>
            </View>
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
    closeButton: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeIcon: {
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
        paddingHorizontal: 16,
    },
    inputSection: {
        paddingVertical: 12,
    },
    textInput: {
        backgroundColor: '#f2e8eb',
        borderRadius: 12,
        height: 56,
        paddingHorizontal: 16,
        fontFamily: 'Plus Jakarta Sans',
        fontSize: 16,
        color: '#1a0f0f',
    },
    section: {
        paddingTop: 16,
    },
    sectionTitle: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 18,
        lineHeight: 23,
        color: '#1a0f0f',
        marginBottom: 12,
    },
    categorySelector: {
        backgroundColor: '#f2e8eb',
        borderRadius: 12,
        height: 56,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    categoryText: {
        fontFamily: 'Plus Jakarta Sans',
        fontSize: 16,
        lineHeight: 24,
    },
    categoryPlaceholder: {
        color: '#8c5c5c',
    },
    categorySelected: {
        color: '#1a0f0f',
    },
    dropdownIcon: {
        width: 14,
        height: 14,
        tintColor: '#1a0f0f',
    },
    categoryOptions: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        marginTop: 8,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    categoryOption: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f2e8eb',
    },
    categoryOptionText: {
        fontFamily: 'Plus Jakarta Sans',
        fontSize: 16,
        color: '#1a0f0f',
    },
    bottomSection: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 24,
    },
    createButton: {
        backgroundColor: '#e8b8ba',
        borderRadius: 24,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    createButtonText: {
        fontFamily: 'Plus Jakarta Sans',
        fontWeight: 'bold',
        fontSize: 16,
        lineHeight: 24,
        color: '#1a0f0f',
        textAlign: 'center',
    },
});