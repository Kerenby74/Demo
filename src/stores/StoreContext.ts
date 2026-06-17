import React from 'react';
import { rootStore, RootStore } from './RootStore';

export const StoreContext = React.createContext<RootStore>(rootStore);
export const useStore = () => React.useContext(StoreContext);