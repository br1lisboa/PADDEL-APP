import { ElementRef, forwardRef, type ComponentProps } from "react";
import { Button as PaperButton } from "react-native-paper";

type ButtonProps = ComponentProps<typeof PaperButton>;
type ButtonRef = ElementRef<typeof PaperButton>;

const Button = forwardRef<ButtonRef, ButtonProps>(function Button(
  { mode = "contained", ...rest },
  ref,
) {
  return <PaperButton ref={ref} mode={mode} {...rest} />;
});

export default Button;
