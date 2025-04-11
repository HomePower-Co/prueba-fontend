import { StatusBar } from 'expo-status-bar'
import { RootNavigation } from './src/navigation/RootNavigation'

import './global.css'

export default function App() {
  return (
    <>
      <RootNavigation />
      <StatusBar style="auto" />
    </>
  )
}
