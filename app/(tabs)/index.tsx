import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
// Pastikan impor ikon ini benar
import { Feather, Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 40) / 2;

const productData = [
  { 
    id: 1, 
    name: 'Mechanical Keyboard RGB', 
    category: 'Keyboards',
    price: 1250000, 
    originalPrice: 1500000,
    discount: 'OFF 15%', 
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=500&auto=format&fit=crop',
  },
  { 
    id: 2, 
    name: 'Wireless Gaming Mouse', 
    category: 'Peripherals',
    price: 750000, 
    originalPrice: 750000,
    discount: null, 
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=500&auto=format&fit=crop',
  },
  { 
    id: 3, 
    name: 'Pro Gaming Headset', 
    category: 'Audio',
    price: 2100000, 
    originalPrice: 2500000,
    discount: 'OFF 20%', 
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop',
  },
  { 
    id: 4, 
    name: 'Ultra Wide Monitor 34"', 
    category: 'Display',
    price: 5400000, 
    originalPrice: 5400000,
    discount: null, 
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=500&auto=format&fit=crop',
  },
];

// Pindahkan ProductCard ke luar atau biarkan seperti ini, tapi pastikan variabel 'styles' sudah terbaca
const ProductCard = ({ product }: { product: any }) => {
  const isDiscounted = product.discount !== null;

  return (
    <View style={styles.cardContainer}>
      {isDiscounted && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{product.discount}</Text>
        </View>
      )}

      <View style={styles.imageWrapper}>
        <Image 
          source={{ uri: product.image }} 
          style={styles.cardImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.categoryText}>{product.category}</Text>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.currentPrice}>Rp{product.price / 1000}k</Text>
          {isDiscounted && (
            <Text style={styles.oldPrice}>Rp{product.originalPrice / 1000}k</Text>
          )}
        </View>
      </View>

      <TouchableOpacity style={styles.addButton}>
        <Feather name="plus" size={18} color="white" />
      </TouchableOpacity>
    </View>
  );
};

// Ubah nama fungsi menjadi 'HomeScreen' atau 'Index' jika menggunakan Expo Router
export default function HomeScreen() {
  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <View style={styles.navIcons}>
          <Feather name="menu" size={24} color="white" />
          <Ionicons name="cart-outline" size={26} color="white" />
        </View>
        <Text style={styles.headerTitle}>TechGears Store</Text>
        <Text style={styles.headerSubtitle}>Upgrade your setup today</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        
        <View style={styles.grid}>
          <View style={styles.row}>
            <ProductCard product={productData[0]} />
            <ProductCard product={productData[1]} />
          </View>
          <View style={styles.row}>
            <ProductCard product={productData[2]} />
            <ProductCard product={productData[3]} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#0F1115',
  },
  header: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 25,
    backgroundColor: '#1A1D23',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  navIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    position: 'absolute',
    top: 50,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  headerSubtitle: {
    color: '#6C727F',
    marginTop: 5,
    fontSize: 14,
  },
  scrollContent: {
    padding: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardContainer: {
    backgroundColor: '#1A1D23',
    width: CARD_WIDTH,
    borderRadius: 20,
    padding: 10,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#2A2E37',
  },
  imageWrapper: {
    width: '100%',
    height: 120,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#2A2E37',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#E74C3C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    zIndex: 2,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardInfo: {
    marginTop: 12,
  },
  categoryText: {
    color: '#3498DB',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  productName: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  currentPrice: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
  oldPrice: {
    color: '#6C727F',
    fontSize: 11,
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  addButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: '#3498DB',
    width: 30,
    height: 30,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  }
});