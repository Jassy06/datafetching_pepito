<<<<<<< HEAD
pimport React, { useContext, useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import PostList from "../components/PostList";
=======
import React, { useContext } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PostList from "../components/PostList";
import { Colors, Spacing, Typography } from "../constants/theme";
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
import { DataContext } from "../context/DataContext";

export default function Index() {
  const { products, setProducts } = useContext(DataContext);

<<<<<<< HEAD
  useEffect(() => {
    fetchProducts();
  }, []);
=======
  const handleHomePress = () => {
    // Reload the page by clearing products and fetching new data
    setProducts([]);
    fetchProducts();
  };
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
<<<<<<< HEAD
=======
      Alert.alert('Error', 'Failed to load products. Please try again.');
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
    }
  };

  if (products.length === 0) {
    return (
      <View style={styles.container}>
<<<<<<< HEAD
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading products...</Text>
=======
        <TouchableOpacity style={styles.homeButton} onPress={handleHomePress}>
          <Text style={styles.homeButtonText}>🏠 Home</Text>
        </TouchableOpacity>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No products loaded</Text>
          <TouchableOpacity style={styles.loadButton} onPress={fetchProducts}>
            <Text style={styles.loadButtonText}>Load Products</Text>
          </TouchableOpacity>
        </View>
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
      </View>
    );
  }

  return (
    <View style={styles.container}>
<<<<<<< HEAD
=======
      <TouchableOpacity style={styles.homeButton} onPress={handleHomePress}>
        <Text style={styles.homeButtonText}>🏠 Home</Text>
      </TouchableOpacity>
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
      <PostList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: "#F5F9FF",
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: "#1976D2",
=======
    backgroundColor: Colors.background,
  },
  homeButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    margin: Spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  homeButtonText: {
    color: Colors.white,
    fontSize: Typography.sizes.md,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  loadButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: 8,
  },
  loadButtonText: {
    color: Colors.white,
    fontSize: Typography.sizes.md,
    fontWeight: '600',
>>>>>>> d24ebe35a7c6089989fd0e3f2a878a096b363fb0
  },
});
