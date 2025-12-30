import { StatusBar } from 'expo-status-bar';
import { TasteScreen } from './src/presentation/screens/TasteScreen';

export default function App() {
  return (
    <>
      <TasteScreen />
      <StatusBar style="dark" />
    </>
  );
}
