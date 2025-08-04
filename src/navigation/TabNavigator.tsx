import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image, View, Text, StyleSheet } from 'react-native';
import ListsScreen from '../screens/ListsScreen';
import AddNewListScreen from '../screens/AddNewListScreen';
import RecipesScreen from '../screens/RecipesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ListDetailScreen from '../screens/ListDetailsScreen';

// Tipos para el stack de Lists
export type ListsStackParamList = {
  ListsMain: undefined;
  AddNewList: undefined;
  ListDetail: {id: number}
};

const Tab = createBottomTabNavigator();
const ListsStack = createNativeStackNavigator<ListsStackParamList>();

const imgListsIcon = "http://localhost:3845/assets/9566a852c21c94d3669ba9c57aeb89d3c4cdd50e.svg";
const imgRecipesIcon = "http://localhost:3845/assets/014e042f1e69bf23d917fe80ec48b1622d14d742.svg";
const imgProfileIcon = "http://localhost:3845/assets/9cbe67c5ca15090aa75eff7c25e7779a3e707359.svg";


const TabIcon = ({ source, focused, label }: { source: string; focused: boolean; label: string }) => (
  <View style={styles.tabIconContainer}>
    <View style={styles.iconContainer}>
      <Image 
        source={{ uri: source }} 
        style={[
          styles.icon,
          { tintColor: focused ? '#1c0d0d' : '#994d52' }
        ]} 
        resizeMode="contain"
      />
    </View>
    <Text style={[
      styles.tabLabel,
      { color: focused ? '#1c0d0d' : '#994d52' }
    ]}>
      {label}
    </Text>
  </View>
);

// Stack Navigator para el tab Lists
function ListsStackNavigator() {
  return (
    <ListsStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <ListsStack.Screen name="ListsMain" component={ListsScreen} />
      <ListsStack.Screen name="AddNewList" component={AddNewListScreen} />
      <ListsStack.Screen name="ListDetail" component={ListDetailScreen} />

    </ListsStack.Navigator>
  );
}

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false, // Usamos nuestro componente personalizado
        tabBarActiveTintColor: '#1c0d0d',
        tabBarInactiveTintColor: '#994d52',
      }}
    >
      <Tab.Screen 
        name="Lists" 
        component={ListsStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={imgListsIcon} focused={focused} label="Lists" />
          ),
        }}
      />
      <Tab.Screen 
        name="Recipes" 
        component={RecipesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={imgRecipesIcon} focused={focused} label="Recipes" />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={imgProfileIcon} focused={focused} label="Profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fcf7f7',
    borderTopWidth: 1,
    borderTopColor: '#f2e8e8',
    paddingTop: 9,
    paddingBottom: 12,
    paddingHorizontal: 16,
    height: 80,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flex: 1,
  },
  iconContainer: {
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,
    height: 24,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
    textAlign: 'center',
  },
});

export default MyTabs;