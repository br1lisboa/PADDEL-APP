import { Card } from "react-native-paper";
import { colors, fontSize, spacing } from "../theme/token";
import Text from "../components/text";
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

type StaticsCardProps = {
  label: string;
  number: string;
  customStylesContainer?: StyleProp<ViewStyle>;
  customStylesText?: StyleProp<TextStyle>;
  customStylesSubText?: StyleProp<TextStyle>;
};

function StaticsCard(props: StaticsCardProps) {
  const {
    label,
    number,
    customStylesContainer,
    customStylesSubText,
    customStylesText,
  } = props;
  return (
    <Card key={label} mode="outlined" style={style.container}>
      <View style={[style.content_container, customStylesContainer]}>
        <Text style={[style.numberText, customStylesText]}>{number}</Text>
        <Text style={[customStylesSubText]}>{label}</Text>
      </View>
    </Card>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  content_container: {
    gap: spacing.md,
    alignItems: "center",
    marginVertical: spacing.md,
  },
  numberText: {
    color: colors.primary,
    fontSize: fontSize.xl,
    lineHeight: fontSize.xxl,
  },
});

export default StaticsCard;
