import ThemeView from '@/presentation/shared/ThemeView'
import ThemeText from '@/presentation/shared/ThemeText'
import { StatusBar } from 'expo-status-bar'
import { Platform } from 'react-native'
import ThemedButton from '@/presentation/shared/ThemedButton'
import { router } from 'expo-router'

const ModalScreen = () => {
  return (
    <ThemeView className='justify-center items-center flex-1' bgColor='#A52182'>
      <ThemeText>ModalScreen</ThemeText>

      <ThemedButton
        onPress={() => router.push('/modal/modal-window-2')}
      >
        Otro modal
      </ThemedButton>

      <ThemedButton
        onPress={() => router.dismiss()}
      >
        Cerrar
      </ThemedButton>

      <StatusBar 
        style={Platform.OS === 'ios' ? 'light' : 'auto'}
      />
    </ThemeView>
  )
}

export default ModalScreen