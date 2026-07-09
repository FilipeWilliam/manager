import './App.css'
import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';
import { Navbar } from './Components/layout/Navbar/Navbar';

export default function App() {
  return <MantineProvider defaultColorScheme='dark'>
    <Navbar />
  </MantineProvider>;
}