import { StackNavigationProp } from "@react-navigation/stack";


export type UserStackParamaList = {
    Login: undefined;
    Register: undefined;
    Lists: undefined;
    Recipes: undefined;
    Profile: undefined
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string; 
}

export interface Data{
  data: User
}

export interface DataList {
    name: string,
    category: string,
    userId: number
}

export type LinkedNavigationProp = StackNavigationProp<UserStackParamaList>;