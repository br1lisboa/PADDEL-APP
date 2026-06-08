import { ComponentProps, ElementRef, forwardRef } from "react";
import { Chip as PaperChip } from "react-native-paper";

type ChipProps = ComponentProps<typeof PaperChip>;
type ChipRef = ElementRef<typeof PaperChip>;

const Chip = forwardRef<ChipRef, ChipProps>(function Chip(
  { children, ...rest },
  ref,
) {
  return (
    <PaperChip ref={ref} {...rest}>
      {children}
    </PaperChip>
  );
});

export default Chip;
