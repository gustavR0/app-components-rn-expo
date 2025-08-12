import ThemedButton from '@/presentation/shared/ThemedButton';
import ThemeView from '@/presentation/shared/ThemeView';
import { Link, router } from 'expo-router';
import { Text } from 'react-native';

const ModalScreen = () => {
  return (
    <ThemeView >
      <Link asChild href='/modal/modal-window' className='mx-3'>
        <Text className='text-light-text dark:text-dark-text my-2 text-xl'>Open Modal</Text>
      </Link>

      <ThemedButton onPress={() => router.push('/modal/modal-window')} className='mx-4'>Abrir modal</ThemedButton>
    </ThemeView>
  );
};
export default ModalScreen;
