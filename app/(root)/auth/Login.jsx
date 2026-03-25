import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useRouter } from "expo-router";
// import { Link } from "expo-router";

const Login = () => {
  const router = useRouter();
  const signup = () => {
    router.push("/(root)/auth/signup");
  };
  const Login = () => {
    router.push("/(root)/(tabs)/home");
  };

  return (
    <View style={styles.container}>
      <View>
        <Image source={require("../../../assets/images/favicon.png")} />
      </View>
      <Text style={styles.title}>Login to Luxe</Text>
      <Text style={styles.subtitle}>Fill in your deatils to continue</Text>
      <Text style={styles.label}>Username or Email Address</Text>
      <TextInput style={styles.input} placeholder="Enter Username or Email" />
      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Password" />
      <TouchableOpacity style={styles.forgotlink}>
        <Text style={styles.forgotlinkText}> Forgot password</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={Login}>
        <Text style={styles.buttontext}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.link} onPress={signup}>
        <Text style={styles.linkText}>Don't have an account signup</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "regular",
    color: "#888",
    marginBottom: 35,
  },
  input: {
    borderWidth: 1,
    borderColor: "#333",
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#1e1e1e",
    color: "#fff",
  },
  button: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#8B5DFF",
    color: "#fff",
    alignItems: "center",
  },
  buttontext: {
    color: "#fff",
    fontWeight: "bold",
  },
  link: {
    marginTop: 15,
    alignItems: "center",
  },
  linkText: {
    fontSize: 13,
    color: "#8B5DFF",
    fontWeight: "bold",
  },
  forgotlink: {
    marginTop: -10,
    marginBottom: 5,
    alignItems: "flex-end",
    paddingVertical: 3,
  },
  forgotlinkText: {
    fontSize: 12,
    color: "#8B5DFF",
  },
  label: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 12,
  },
});
