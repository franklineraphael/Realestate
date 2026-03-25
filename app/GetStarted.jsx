import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Video } from "expo-av";
import { useRouter } from "expo-router";

const GetStarted = () => {
  const router = useRouter();
  const handlePress = () => {
    router.push("/(root)/auth/Login");
  };
  return (
    <View style={styles.container}>
      <Video
        source={require("../assets/images/video.mp4")}
        resizeMode="cover"
        isLooping
        shouldPlay
        isMuted
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.desc}>Welcome to Upfluence</Text>
          <Text style={styles.title}>
            <Text style={styles.colorTitle}>Upfluence</Text> gets you closer to
            your ideal idea
          </Text>
          <Text style={styles.desc}>
            Level up your relevant activity and lifestyle with product and
            service!
          </Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Signin with Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: "black",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    // top: 280,
    position: "absolute",
    bottom: 40,
  },

  desc: {
    fontSize: 16,
    marginTop: 5,
    textAlign: "center",
    color: "black",
  },
  title: {
    fontSize: 37,
    fontWeight: 700,
    lineHeight: 40,
    textAlign: "center",
    color: "black",
  },
  colorTitle: {
    color: "#885DFF",
  },
  button: {
    padding: 18,
    borderRadius: 5,
    backgroundColor: "#885DFF",
    marginTop: 7,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: 500,
  },
});
