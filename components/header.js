import { View, TouchableOpacity, Image, StyleSheet } from "react-native";

// Functional Component with props
const Header = (props) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => props.drawer.current.openDrawer()}>
        <Image source={require("../assets/menu.png")} />
      </TouchableOpacity>

      <View style={styles.iconsView}>
        <Image source={require("../assets/facebook.png")} style={styles.icons} />
        <Image source={require("../assets/youtube.png")} style={styles.icons} />
        <Image source={require("../assets/twitter.png")} style={styles.icons} />
        <Image source={require("../assets/search.png")} style={styles.icons} />
      </View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  header: {
    backgroundColor: "#AA0002",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  iconsView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icons: {
    width: 36,
    height: 16,
    resizeMode: "contain",
    marginLeft: 10,
  },
});

export default Header;

