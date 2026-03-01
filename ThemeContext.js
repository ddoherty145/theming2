import React from 'react';
import { lightTheme } from './theme';

const defaultContext = {
  theme: lightTheme,
  mode: 'light',
  setMode: () => {},
};

export const ThemeContext = React.createContext(defaultContext);
