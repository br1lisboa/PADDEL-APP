import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import TextInputElement, { TextInputElementProps } from "../text-input-element";

type TextInputProp<T extends FieldValues> = Omit<
  TextInputElementProps,
  "value" | "onChangeText" | "onBlur"
> & {
  name: FieldPath<T>;
  control: Control<T>;
};

const TextInput = <T extends FieldValues>(props: TextInputProp<T>) => {
  const { name, control, label, ...rest } = props;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, ...restOfField }, fieldState }) => (
        <TextInputElement
          {...rest}
          {...restOfField}
          onChangeText={onChange}
          error={!!fieldState.error}
          label={!!fieldState.error ? fieldState.error?.message : label}
        />
      )}
    />
  );
};

export default TextInput;
