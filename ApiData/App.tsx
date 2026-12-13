import { useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View, ScrollView } from 'react-native';
import { fetchProduct } from './services/foodApi';
import { Product } from './types/Product';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import ProductSlot from './components/ProductSlot';
import CompareTable from './components/CompareTable';

type Slot = 'A' | 'B';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcodes, setBarcodes] = useState<Record<Slot, string>>({ A: '', B: '' });
  const [products, setProducts] = useState<Record<Slot, Product | null>>({ A: null, B: null });
  const [scanFor, setScanFor] = useState<Slot | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (slot: Slot, code: string) => {
    const trimmed = code.trim();
    if (!/^\d{8,13}$/.test(trimmed)) {
      setError('Viivakoodissa pitää olla 8–13 numeroa');
      return;
    }

    const other: Slot = slot === 'A' ? 'B' : 'A';
    if (barcodes[other].trim() === trimmed && products[other]) {
      setError('Tämä tuote on jo toisella puolella');
      return;
    }

    setLoading(true);
    setError('');
    setProducts((prev) => ({ ...prev, [slot]: null }));

    try {
      const result = await fetchProduct(trimmed);
      if (result === null) {
        setError('Tuotetta ei löytynyt');
      } else {
        setProducts((prev) => ({ ...prev, [slot]: result }));
      }
    } catch {
      setError('Verkkovirhe, yritä uudelleen');
    } finally {
      setLoading(false);
    }
  };

  const openScanner = async (slot: Slot) => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        setError('Kameran käyttöön tarvitaan lupa');
        return;
      }
    }
    setError('');
    setScanFor(slot);
  };

  const handleBarcodeScanned = ({ data, type }: BarcodeScanningResult) => {
    if (!scanFor) return;
    if (type !== 'ean13' && type !== 'ean8') return;
    const slot = scanFor;
    setScanFor(null);
    setBarcodes((prev) => ({ ...prev, [slot]: data }));
    handleSearch(slot, data);
  };

  if (scanFor) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
          onBarcodeScanned={handleBarcodeScanned}
        />
        <View style={styles.cancelButton}>
          <Button title="Peruuta" onPress={() => setScanFor(null)} />
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tuotevertailu</Text>

      {(['A', 'B'] as Slot[]).map((slot) => (
        <ProductSlot
          key={slot}
          label={`Tuote ${slot}`}
          barcode={barcodes[slot]}
          product={products[slot]}
          onChangeBarcode={(text) => setBarcodes((prev) => ({ ...prev, [slot]: text }))}
          onSearch={() => handleSearch(slot, barcodes[slot])}
          onScan={() => openScanner(slot)}
        />
      ))}

      {loading && <ActivityIndicator size="large" />}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {products.A && products.B && <CompareTable a={products.A} b={products.B} />}

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', alignItems: 'center', padding: 16, paddingTop: 60, paddingBottom: 100 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  error: { color: 'red', marginTop: 8 },
  cameraContainer: { flex: 1 },
  cancelButton: { position: 'absolute', bottom: 40, alignSelf: 'center' },
});
