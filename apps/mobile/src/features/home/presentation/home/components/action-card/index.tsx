import { StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import Text from "../../../../../../shared/components/text";
import { spacing } from "../../../../../../shared/theme/token";

function ActionCard({ text, icon }: { text: string; icon: React.JSX.Element }) {
  return (
    <Card mode="outlined" key={text} style={style.card_action}>
      <Card.Content style={style.card_action_content}>
        {icon}
        <Text>{text}</Text>
      </Card.Content>
    </Card>
  );
}

const style = StyleSheet.create({
  card_action: {
    flex: 1,
  },

  card_action_content: {
    gap: spacing.md,
  },
});

export default ActionCard;
