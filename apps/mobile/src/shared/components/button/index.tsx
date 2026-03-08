import { ElementRef, forwardRef, type ComponentProps } from "react";
import { Button as PaperButton } from "react-native-paper";
import { colors } from "../../theme/token";

type ButtonProps = ComponentProps<typeof PaperButton>;
type ButtonRef = ElementRef<typeof PaperButton>;

const Button = forwardRef<ButtonRef, ButtonProps>(function Button(
  { mode = "contained", textColor = colors.textPrimary, ...rest },
  ref,
) {
  return <PaperButton ref={ref} mode={mode} textColor={textColor} {...rest} />;
});

export default Button;
