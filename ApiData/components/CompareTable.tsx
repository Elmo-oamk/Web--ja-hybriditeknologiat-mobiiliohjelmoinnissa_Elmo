import { StyleSheet, Text, View } from 'react-native';
import { Product } from '../types/Product';
import { compareProducts, Light, trafficLight } from '../utils/compare';

interface Props {
  a: Product;
  b: Product;
}

const LIGHT_COLORS: Record<Light, string> = { green: '#2e7d32', yellow: '#f9a825', red: '#c62828' };

function format(value?: number): string {
  return value === undefined ? '–' : value.toFixed(1);
}

export default function CompareTable({ a, b }: Props) {
  const result = compareProducts(a, b);

  return (
    <View style={styles.table}>
      <View style={styles.row}>
        <Text style={[styles.cell, styles.header]}>/ 100 g</Text>
        <Text style={[styles.cell, styles.header]}>A</Text>
        <Text style={[styles.cell, styles.header]}>B</Text>
      </View>

      {result.rows.map((row) => {
        const lightA = trafficLight(row.key, row.a);
        const lightB = trafficLight(row.key, row.b);
        return (
          <View key={row.key} style={styles.row}>
            <Text style={styles.cell}>{row.label}</Text>
            <Text style={[styles.cell, row.winner === 'A' && styles.winner, lightA && { color: LIGHT_COLORS[lightA] }]}>
              {format(row.a)}
            </Text>
            <Text style={[styles.cell, row.winner === 'B' && styles.winner, lightB && { color: LIGHT_COLORS[lightB] }]}>
              {format(row.b)}
            </Text>
          </View>
        );
      })}

      <Text style={styles.summary}>
        {result.overall === 'tasan'
          ? `Tasapeli ${result.scoreA}–${result.scoreB}`
          : `Parempi valinta: ${result.overall} (${result.scoreA}–${result.scoreB})`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  table: { width: '100%', marginTop: 8 },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#eee', paddingVertical: 6 },
  cell: { flex: 1, textAlign: 'center' },
  header: { fontWeight: 'bold' },
  winner: { fontWeight: 'bold', backgroundColor: '#e8f5e9' },
  summary: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 12 },
});