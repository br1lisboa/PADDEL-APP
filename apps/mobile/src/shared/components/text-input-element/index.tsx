import { ComponentProps, forwardRef } from "react";
import { TextInput as RNTextInput } from "react-native";
import { TextInput as PaperTextInput } from "react-native-paper";

export type TextInputElementProps = ComponentProps<typeof PaperTextInput>;

const TextInputElement = forwardRef<RNTextInput, TextInputElementProps>(
  function TextInput({ mode = "outlined", ...rest }, ref) {
    return <PaperTextInput ref={ref} mode={mode} {...rest} />;
  },
);

export default TextInputElement;
