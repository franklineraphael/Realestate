import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  View,
  Image,
  FlatList,
  SafeAreaView,
} from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";

const home = () => {
  const router = useRouter();

  const properties = [
    {
      id: 1,
      title: "Tech influencer",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
      price: "N11,000,000",
      amount: 11000000,
      ratings: 4.8,
      reviews: 10,
      image:
        "https://images.pexels.com/photos/6953805/pexels-photo-6953805.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      title: "Fashion influencer",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
      price: "N1,000,000",
      amount: 1000000,
      ratings: 4.8,
      reviews: 10,
      image:
        "https://images.pexels.com/photos/8307702/pexels-photo-8307702.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    },
    {
      id: 3,
      title: "Model",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
      price: "N400,000",
      amount: 400000,
      ratings: 4.8,
      reviews: 10,
      image:
        "https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 4,
      title: "Real estate influencer",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
      price: "N550,000",
      amount: 550000,
      ratings: 4.8,
      reviews: 10,
      image:
        "https://images.pexels.com/photos/4832514/pexels-photo-4832514.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 5,
      title: "Product influencer",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
      price: "N5,000,000",
      amount: 5000000,
      ratings: 4.8,
      reviews: 10,
      image:
        "https://images.pexels.com/photos/6920042/pexels-photo-6920042.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.headerContainer}>
        <View style={styles.profileSection}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXBhcnRtZW50JTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D",
            }}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.greeting}>Good day </Text>
            <Text style={styles.name}>FRANKLINE RAPHAEL </Text>
          </View>
        </View>
        <TouchableOpacity>
          <MaterialIcons
            name="search"
            size={24}
            color="black"
            style={styles.notificationIcon}
          />
          {/* <Image source={{uri:""}} style ={styles.notificationIcon}/> */}
        </TouchableOpacity>
      </View>

      {/* search bar */}
      <View style={styles.searchContainer}>
        <Feather
          name="search"
          size={18}
          color="gray"
          style={styles.searchIcon}
        />
        <TextInput placeholder="search something" style={styles.searchInput} />
        <Ionicons
          name="filter"
          size={14}
          color="gray"
          style={styles.searchIcons}
        />
      </View>
      {/* featured section */}
      <View>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        <FlatList
          data={properties}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.featuredCard}
              onPress={() =>
                router.push({ pathname: "/details", params: item })
              }
            >
              <Image
                source={{ uri: item.image }}
                style={styles.featuredImage}
              />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorinzotal: 20,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  greeting: {
    color: "#666",
  },
  name: {
    fontWeight: "bold",
    fontSize: 18,
  },
  searchContainer: {
    margin: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 20,
  },
  searchInput: {
    flex: 1,
    padding: 17,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  seeAll: {
    color: "#8B5DFF",
  },

  featuredCard: {
    flex: 1,
    margin: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
  },
  featuredImage: {
    height: 120,
    width: "100%",
    borderRadius: 4,
  },
  cardTitle: {
    fontWeight: "bold",
    margin: 5,
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#008000",
    marginTop: 5,
  },
});
