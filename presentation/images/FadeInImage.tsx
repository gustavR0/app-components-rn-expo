import { View, ActivityIndicator, StyleProp, ImageStyle, Animated } from 'react-native'
import { useState } from 'react'
import { useAnimation } from '@/hooks/useAnimation';

interface Props {
    uri: string;
    style?: StyleProp<ImageStyle>;
}

const FadeInImage = ({ uri, style }: Props) => {

    const [onLoadEnd, setOnLoadEnd] = useState(true);

    const { fadeIn, animatedOpacity } = useAnimation();

  return (
    <View style={{justifyContent: 'center', alignItems: 'center' }}>
        {
            onLoadEnd && 
            <ActivityIndicator
                style={{ position: 'absolute' }}
                size={30}
                color="gray"
            />
        }
      <Animated.Image
        source={{ uri }}
        style={[style, { opacity: animatedOpacity }]}
        onLoadEnd={() => {
            fadeIn({});
            setOnLoadEnd(false);
        }}
      />
    </View>
  )
}

export default FadeInImage