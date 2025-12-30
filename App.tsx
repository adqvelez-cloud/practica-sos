import { StatusBar } from 'expo-status-bar';
import { TodoScreen } from './src/presentation/screens/TodoScreen';

export default function App() {
  return (
    <>
      <TodoScreen />
      <StatusBar style="dark" />
    </>
  );
}
