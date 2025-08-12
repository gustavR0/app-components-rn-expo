import { Text, TextProps } from "react-native";

type TextType = "normal" | "h1" | "h2" | "semi-bold" | "link"; // Example

interface Props extends TextProps {
  className?: string;
  type?: TextType;
}

const ThemeText = ({ className, type, ...rest }: Props) => {
  return (
    <Text
      className={[
        'text-light-text dark:text-dark-text',
        type === "normal" ? "text-base" : undefined,
        type === "h1" ? "text-4xl font-bold" : undefined,
        type === "h2" ? "text-3xl font-semibold" : undefined,
        type === "semi-bold" ? "font-semibold" : undefined,
        type === "link" ? "text-blue-500 font-normal underline" : undefined,
        className,
      ].join(" ")}
      {...rest}
    />
  );
};

export default ThemeText;
