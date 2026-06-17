import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StoreContext } from './src/stores/StoreContext';
import { rootStore } from './src/stores/RootStore';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
    return (
        <StoreContext.Provider value={rootStore}>
            <SafeAreaProvider>
                <SafeAreaView style={{ flex: 1 }}>
                    <AppNavigator />
                </SafeAreaView>
            </SafeAreaProvider>
        </StoreContext.Provider>
    );
}

export default App;