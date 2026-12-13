import { Nutriments, Product } from '../types/Product';

type Better = 'lower' | 'higher';

export const RULES: { key: keyof Nutriments; label: string; better: Better }[] = [
    { key: 'energy-kcal_100g', label: 'Energia (kcal)', better: 'lower' },
    { key: 'sugars_100g', label: 'Sokeri', better: 'lower' },
    { key: 'salt_100g', label: 'Suola', better: 'lower' },
    { key: 'proteins_100g', label: 'Proteiini', better: 'higher' },
    { key: 'fat_100g', label: 'Rasva', better: 'lower' },
    { key: 'saturated-fat_100g', label: 'Tyydyttynyt rasva', better: 'lower' },
    { key: 'fiber_100g', label: 'Kuitu', better: 'higher' },
    // ...
];

export type Winner = 'A' | 'B' | 'tasan' | 'ei tietoa';

export interface CompareRow {
    key: keyof Nutriments;
    label: string;
    a?: number;
    b?: number;
    winner: Winner;
}

export interface CompareResult {
    rows: CompareRow[];
    scoreA: number;
    scoreB: number;
    overall: 'A' | 'B' | 'tasan';
}

export function compareProducts(a: Product, b: Product): CompareResult {
    let scoreA = 0;
    let scoreB = 0;

    const rows = RULES.map((rule) => {
        const va = a.nutriments[rule.key];
        const vb = b.nutriments[rule.key];

        let winner: Winner;
        if (va === undefined || vb === undefined) {
            winner = 'ei tietoa';
        } else if (va === vb) {
            winner = 'tasan';
        } else if (rule.better === 'lower') {
            winner = va < vb ? 'A' : 'B';
        } else {
            winner = va > vb ? 'A' : 'B';
        }

        if (winner === 'A') scoreA++;
        if (winner === 'B') scoreB++;

        return { key: rule.key, label: rule.label, a: va, b: vb, winner };
    });

    const overall = scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : 'tasan';
    return { rows, scoreA, scoreB, overall };
}

export type Light = 'green' | 'yellow' | 'red';

const LIMITS: Partial<Record<keyof Nutriments, { low: number; high: number }>> = {
    sugars_100g: { low: 5, high: 22.5 },
    fat_100g: { low: 3, high: 17.5 },
    'saturated-fat_100g': { low: 1.5, high: 5 },
    salt_100g: { low: 0.3, high: 1.5 },
};

export function trafficLight(key: keyof Nutriments, value?: number): Light | null {
    const limit = LIMITS[key];
    if (!limit || value === undefined) return null;
    if (value <= limit.low) return 'green';
    if (value > limit.high) return 'red';
    return 'yellow';
}