import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/user';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { ListsStackParamList } from '../navigation/TabNavigator';

const imgVector0 =
  'http://localhost:3845/assets/c26edfc96f31b28ce9f55aa56723f8039f246649.svg';
const imgDepth4Frame0 =
  'http://localhost:3845/assets/902a4ba7665e7e77483deb85ca38a71caad24d43.svg'; 
const imgFloatingPlusIcon =
  'http://localhost:3845/assets/99cd7aa01eae311ef92bf2a9c014685c13cab593.svg';



// List item component
const ListItem = ({ title, subtitle, onPress }: { title: string; subtitle: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.listItem} onPress={onPress}>
    <View style={styles.iconContainer}>
      <Image
        source={{ uri: imgDepth4Frame0 }}
        style={styles.listIcon}
        resizeMode="contain"
      />
    </View>
    <View style={styles.textContainer}>
      <Text style={styles.listTitle}>{title}</Text>
      <Text style={styles.listSubtitle}>{subtitle}</Text>
    </View>
  </TouchableOpacity>
);

export default function ListsScreen() {
  const navigation = useNavigation<any>();
  const [listas, setListas] = React.useState<Array<{ id: number; name: string; category: string }>>([]);
  const handleAddList = () => {
    console.log('Add new list pressed');
    navigation.navigate('AddNewList');
  };

  const handleOnPress = (id: number) => {
    navigation.navigate("ListDetail", id)
  }

  useFocusEffect(
    React.useCallback(() => {
      userService.getUserList().then((data) => {
        setListas(Array.isArray(data) ? data : []);
      });
    }, [])
  );
  

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.headerTitle}>Grocery List</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Image
            source={{ uri: imgVector0 }}
            style={styles.addIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Lists */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {listas.map(list => (
          <ListItem key={list.id} title={list.name} subtitle={list.category} onPress={() => handleOnPress(list.id)}/>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.floatingButton} onPress={handleAddList}>
        <Image
          source={{ uri: imgFloatingPlusIcon }}
          style={styles.floatingIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcf7f7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 48, 
  },
  headerTitle: {
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 23,
    color: '#1c0d0d',
    textAlign: 'center',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    width: 18,
    height: 18,
    tintColor: '#1c0d0d',
  },
  content: {
    flex: 1,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 72,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#f2e8e8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listIcon: {
    width: 24,
    height: 24,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  listTitle: {
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 24,
    color: '#1c0d0d',
    marginBottom: 2,
  },
  listSubtitle: {
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 21,
    color: '#994d52',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#eb2933',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8, 
    shadowColor: '#000', 
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  floatingIcon: {
    width: 24,
    height: 24,
    tintColor: '#ffffff',
  },
});
