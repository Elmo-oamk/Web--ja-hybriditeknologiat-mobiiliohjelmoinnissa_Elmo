import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { Product } from '../types/Product';

interface Props {
    label: string;
    barcode: string;
    product: Product | null;
    onChangeBarcode: (text: string) => void;
    onSearch: () => void;
    onScan: () => void;
}

export default function ProductSlot({ label, barcode, product, onChangeBarcode, onSearch, onScan }: Props) {
    return (
        <View style={styles.slot}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                value={barcode}
                onChangeText={onChangeBarcode}
                keyboardType="number-pad"
                placeholder="Viivakoodi"
            />
            <View style={styles.buttons}>
                <Button title="Hae" onPress={onSearch} />
                <Button title="Skannaa" onPress={onScan} />
            </View>
            {product && (
                <View style={styles.card}>
                    {!!product.image_front_small_url && (
                        <Image source={{ uri: product.image_front_small_url }} style={styles.image} resizeMode="contain" />
                    )}
                    <Text style={styles.name}>{product.product_name ?? 'Nimetön tuote'}</Text>
                    {!!product.brands && <Text>{product.brands}</Text>}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, width: '80%', marginBottom: 12 },
    buttons: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    card: { alignItems: 'center', marginTop: 16 },
    image: { width: 120, height: 120 },
    name: { fontSize: 18, fontWeight: 'bold', marginTop: 8, textAlign: 'center' },
    slot: { width: '100%', alignItems: 'center', padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 12, marginBottom: 12 },
    label: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
});