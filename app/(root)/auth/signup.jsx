import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { router, useRouter } from "expo-router";

const signup = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Your Account</Text>
        <Text style={styles.subtitle}>Fill in your details to continue</Text>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter full name"
          placeholderTextColor="#888"
        />

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Username"
          placeholderTextColor="#888"
        />
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Email"
          placeholderTextColor="#888"
        />
        <Text style={styles.label}>password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#888"
        />
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttontext}>signup</Text>
      </TouchableOpacity>
    </View>
  );
};

export default signup;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    flex: 1,
    justifyContent: "center",
  },
  content: {},
  input: {
    borderWidth: 1,
    borderColor: "#333",
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#1e1e1e",
    color: "#fff",
  },
  buttontext: {
    color: "#fff",
    fontWeight: "bold",
  },
  label: {
    color: "white",
    paddingTop: "10",
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: "30",
  },
  subtitle: {
    color: "grey",
    paddingTop: "10",
    paddingBottom: "10",

    fontSize: "15",
  },
  button: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#8B5DFF",
    color: "#fff",
    alignItems: "center",
    marginTop: "10",
  },
  buttontext: {
    color: "#fff",
    fontWeight: "bold",
  },
});
