import AsyncStorage from '@react-native-async-storage/async-storage';
import { DataList } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export const userService = {
  async getCurrentUser(token: string) {
    const res = await fetch('http://localhost:3000/api/user/me', {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) return null;
    const result = await res.json();
    const user = await result.data;
    return user;
  },
  async addNewList(data: DataList) {
    const token = await AsyncStorage.getItem('authToken');
    try {
      const res = await fetch('http://localhost:3000/api/lists', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      const response = await res.json();
      console.log('Success:', response);
      return response;
    } catch (error) {
      console.error('Error:', error);
      return null;
    }
  },
  async getUserList(){
    const token = await AsyncStorage.getItem('authToken');
    try {
        const res = await fetch(`http://localhost:3000/api/lists`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const response = await res.json();
      console.log('Success:', response.data);
      return response.data;
        
    } catch (error) {
        console.error('Error:', error);
    }

  }
};
