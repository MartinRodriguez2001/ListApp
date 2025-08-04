/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import NavigationStack from './src/navigation/NavigationStack';
import { Provider } from 'react-redux';
import { store } from './src/store';


function App() {
  return (
    <Provider store={store}>
      <NavigationStack />
    </Provider>
    
  )
}

export default App;
