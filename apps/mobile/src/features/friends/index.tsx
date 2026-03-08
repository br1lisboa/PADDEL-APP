import { StyleSheet } from "react-native";
import ScreenLayout from "../../shared/components/screen-layout";
import ScreenTitle from "../../shared/components/screen-title";
import Text from "../../shared/components/text";
import { spacing } from "../../shared/theme/token";

const Friends = () => {
  return (
    <ScreenLayout customStyle={style.container}>
      <ScreenTitle title="Mis amigos" />
    </ScreenLayout>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxl,
  },
});

export default Friends;
