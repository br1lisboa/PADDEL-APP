import { ComponentProps, forwardRef } from "react";
import { TextInput as RNTextInput } from "react-native";
import { TextInput as PaperTextInput } from "react-native-paper";

type TextInputProps = ComponentProps<typeof PaperTextInput>;

const TextInput = forwardRef<RNTextInput, TextInputProps>(function TextInput(
  { mode = "outlined", ...rest },
  ref,
) {
  return <PaperTextInput ref={ref} mode={mode} {...rest} />;
});

export default TextInput;
