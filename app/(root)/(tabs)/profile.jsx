import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  return (
    <SafeAreaView>
      <View style={styles.Headercontainer}>
        <View style={styles.container}>
          <Image
            source={{
              url: "https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=800",
            }}
            style={styles.image}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default profile;

const styles = StyleSheet.create({});
