import React, { useContext, useMemo, useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
<<<<<<< HEAD
=======
import { BorderRadius, Colors, Shadows, Spacing, Typography } from "../constants/theme";
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
import { DataContext } from "../context/DataContext";
import { Products } from "../types/types";

const screenWidth = Dimensions.get("window").width;

export default function PostList() {
  const { products, addToCart } = useContext(DataContext);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products based on search query (case-insensitive)
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const lowerQuery = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery, products]);

  const renderProduct = ({ item, index }: { item: Products; index: number }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.productImage} />

      <Text style={styles.title}>
        {index + 1}. {item.title}
      </Text>
      <Text style={styles.description}>{item.description}</Text>

      <Text style={styles.price}>Price: ${item.price.toFixed(2)}</Text>
      <Text style={styles.detailText}>Discount: {item.discountPercentage}%</Text>
      <Text style={styles.detailText}>Rating: {item.rating} ⭐</Text>
      <Text style={styles.detailText}>Stock: {item.stock}</Text>
      <Text style={styles.detailText}>Brand: {item.brand}</Text>
      <Text style={styles.detailText}>Category: {item.category}</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          addToCart(item);
          Alert.alert("Added to Cart", `${item.title} has been added to your cart.`);
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
<<<<<<< HEAD
      <Text style={styles.header}>CartGo</Text>

      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search products..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        clearButtonMode="while-editing"
        autoCorrect={false}
        autoCapitalize="none"
      />
=======
      <Text style={styles.header}>Shopeefy</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
          autoCorrect={false}
          autoCapitalize="none"
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={styles.noResultsText}>No products found.</Text>
        }
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: "#E3F2FD",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1565C0",
    marginBottom: 12,
    alignSelf: "center",
  },
  searchBar: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginVertical: 8,
    width: (screenWidth - 48) / 2,
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  productImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 8,
  },
  title: {
    fontWeight: "700",
    fontSize: 14,
    color: "#0D47A1",
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: "#5C6BC0",
    marginBottom: 8,
    lineHeight: 16,
  },
  price: {
    fontWeight: "700",
    fontSize: 14,
    color: "#1976D2",
  },
  detailText: {
    fontSize: 11,
    color: "#3949AB",
    marginTop: 2,
  },
  addButton: {
    marginTop: 8,
    backgroundColor: "#1976D2",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },
  noResultsText: {
    textAlign: "center",
    fontSize: 16,
    color: "#5C6BC0",
    marginTop: 40,
=======
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    backgroundColor: Colors.background,
  },
  header: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    alignSelf: "center",
    textShadowColor: Colors.primaryLight,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  searchContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  searchBar: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    fontSize: Typography.sizes.md,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    ...Shadows.medium,
  },
  searchIcon: {
    position: 'absolute',
    left: Spacing.md,
    top: Spacing.sm + 2,
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
<<<<<<< HEAD
    marginHorizontal: 8,
=======
    marginHorizontal: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
    width: (screenWidth - 48) / 2,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    ...Shadows.medium,
  },
  productImage: {
    width: "100%",
    height: 120,
    borderRadius: BorderRadius.lg,
    resizeMode: "cover",
    marginBottom: Spacing.sm,
  },
  title: {
    fontWeight: Typography.weights.bold,
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    lineHeight: 16,
  },
  price: {
    fontWeight: Typography.weights.bold,
    fontSize: Typography.sizes.sm,
    color: Colors.primaryDark,
  },
  detailText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  addButton: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonText: {
    color: Colors.white,
    fontWeight: Typography.weights.bold,
    fontSize: Typography.sizes.xs,
  },
  noResultsText: {
    textAlign: "center",
    fontSize: Typography.sizes.md,
    color: Colors.textLight,
    marginTop: Spacing.xl,
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
  },
});
