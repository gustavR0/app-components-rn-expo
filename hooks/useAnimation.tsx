import { useRef } from "react";
import { Animated, Easing } from "react-native";

export const useAnimation = () => {
    const animatedOpacity = useRef(new Animated.Value(0)).current;
    const animatedTop = useRef(new Animated.Value(0)).current;

    const fadeIn = ({
        duration = 500, 
        toValue = 1, 
        easing = Easing.linear, 
        callback = () => {}
    }) => {
        Animated.timing(animatedOpacity, {
            toValue,
            duration,
            useNativeDriver: true,
            easing,
        }).start(callback);
    }

    const fadeOut = ({
        duration = 500, 
        toValue = 0, 
        easing = Easing.ease, 
        callback = () => {}}
    ) => {
        Animated.timing(animatedOpacity, {
            toValue,
            duration,
            useNativeDriver: true,
            easing
        }).start(callback);
    }

    const startMovingTopPosition = ({
        initialPosition = -100,
        duration = 500, 
        toValue = 0, 
        easing = Easing.ease, 
        callback = () => {}}) => {
        animatedTop.setValue(initialPosition);

        Animated.timing(animatedTop, {
            toValue,
            duration,
            useNativeDriver: true,
            easing
        }).start(callback);
    }

    return {
        animatedOpacity,
        animatedTop,
        fadeIn,
        fadeOut,
        startMovingTopPosition
    };
}
