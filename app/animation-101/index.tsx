import { useAnimation } from '@/hooks/useAnimation';
import ThemedButton from '@/presentation/shared/ThemedButton';
import ThemeView from '@/presentation/shared/ThemeView';
import { Animated } from 'react-native';

const Animation101Screen = () => {

  const { animatedOpacity, animatedTop, fadeIn, fadeOut, startMovingTopPosition } = useAnimation();

  return (
    <ThemeView margin className='justify-center items-center flex-1'>
      <Animated.View className='bg-light-secondary dark:bg-dark-secondary rounded-xl w-40 h-40' style={{ opacity: animatedOpacity, transform: [{ translateY: animatedTop }] }} />
      <ThemedButton className='my-5' onPress={() => {
        fadeIn({})
        startMovingTopPosition({initialPosition: -100});
        }}>FadeIn</ThemedButton>
      <ThemedButton className='my-5' onPress={() => fadeOut({})}>FadeOut</ThemedButton>
    </ThemeView>
  );
};
export default Animation101Screen;
