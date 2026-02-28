import { type ComponentProps } from "react";
import { Text as PaperText } from "react-native-paper";

type TextProps = ComponentProps<typeof PaperText>;

function Text({ variant = "bodyMedium", ...rest }: TextProps) {
  return <PaperText variant={variant} {...rest} />;
}

export default Text;
