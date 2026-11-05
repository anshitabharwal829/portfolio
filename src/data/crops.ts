/**
 * Reference profiles for the Lab's Crop Advisor.
 *
 * NOT the trained model. These are rounded, approximate average conditions per crop (in the style of
 * the public Kaggle "Crop Recommendation" dataset) used by a simple nearest-profile scorer so the idea
 * is explorable in the browser. To plug in the real model later, replace `scoreCrops` in
 * src/lib/crop-advisor.ts with a call to an exported model (ONNX in the browser, or an API route).
 */
export interface Conditions { n: number; p: number; k: number; temp: number; humidity: number; ph: number; rain: number }

export const fields: { key: keyof Conditions; label: string; unit: string; min: number; max: number; step: number }[] = [
  { key: "n", label: "Nitrogen (N)", unit: "kg/ha", min: 0, max: 140, step: 1 },
  { key: "p", label: "Phosphorus (P)", unit: "kg/ha", min: 5, max: 145, step: 1 },
  { key: "k", label: "Potassium (K)", unit: "kg/ha", min: 5, max: 205, step: 1 },
  { key: "temp", label: "Temperature", unit: "°C", min: 8, max: 44, step: 0.5 },
  { key: "humidity", label: "Humidity", unit: "%", min: 14, max: 100, step: 1 },
  { key: "ph", label: "Soil pH", unit: "", min: 3.5, max: 9.9, step: 0.1 },
  { key: "rain", label: "Rainfall", unit: "mm", min: 20, max: 300, step: 1 },
];

export const crops: ({ name: string } & Conditions)[] = [
  { name: "Rice", n: 80, p: 48, k: 40, temp: 24, humidity: 82, ph: 6.4, rain: 236 },
  { name: "Maize", n: 78, p: 48, k: 20, temp: 22, humidity: 65, ph: 6.2, rain: 85 },
  { name: "Chickpea", n: 40, p: 68, k: 80, temp: 19, humidity: 17, ph: 7.3, rain: 80 },
  { name: "Kidney beans", n: 21, p: 68, k: 20, temp: 20, humidity: 22, ph: 5.7, rain: 106 },
  { name: "Pigeon peas", n: 21, p: 68, k: 20, temp: 28, humidity: 48, ph: 5.8, rain: 149 },
  { name: "Moth beans", n: 21, p: 48, k: 20, temp: 28, humidity: 53, ph: 6.8, rain: 51 },
  { name: "Mung bean", n: 21, p: 48, k: 20, temp: 28, humidity: 85, ph: 6.7, rain: 48 },
  { name: "Black gram", n: 40, p: 68, k: 19, temp: 30, humidity: 65, ph: 7.1, rain: 68 },
  { name: "Lentil", n: 19, p: 68, k: 19, temp: 24, humidity: 65, ph: 6.9, rain: 46 },
  { name: "Pomegranate", n: 18, p: 19, k: 40, temp: 22, humidity: 90, ph: 6.4, rain: 108 },
  { name: "Banana", n: 100, p: 82, k: 50, temp: 27, humidity: 80, ph: 6.0, rain: 104 },
  { name: "Mango", n: 20, p: 27, k: 30, temp: 31, humidity: 50, ph: 5.8, rain: 95 },
  { name: "Grapes", n: 23, p: 132, k: 200, temp: 24, humidity: 82, ph: 6.0, rain: 70 },
  { name: "Watermelon", n: 99, p: 17, k: 50, temp: 26, humidity: 85, ph: 6.5, rain: 50 },
  { name: "Muskmelon", n: 100, p: 17, k: 50, temp: 29, humidity: 92, ph: 6.4, rain: 25 },
  { name: "Apple", n: 21, p: 134, k: 200, temp: 23, humidity: 92, ph: 5.9, rain: 113 },
  { name: "Orange", n: 20, p: 10, k: 10, temp: 23, humidity: 92, ph: 7.0, rain: 110 },
  { name: "Papaya", n: 49, p: 59, k: 50, temp: 34, humidity: 92, ph: 6.7, rain: 143 },
  { name: "Coconut", n: 22, p: 17, k: 31, temp: 27, humidity: 95, ph: 6.0, rain: 175 },
  { name: "Cotton", n: 118, p: 46, k: 20, temp: 24, humidity: 80, ph: 6.9, rain: 80 },
  { name: "Jute", n: 78, p: 46, k: 40, temp: 25, humidity: 80, ph: 6.7, rain: 175 },
  { name: "Coffee", n: 101, p: 29, k: 30, temp: 26, humidity: 59, ph: 6.8, rain: 158 },
];

export const presets: { label: string; values: Conditions }[] = [
  { label: "Paddy-like", values: { n: 80, p: 48, k: 40, temp: 24, humidity: 82, ph: 6.4, rain: 230 } },
  { label: "Dry-land pulses", values: { n: 38, p: 66, k: 78, temp: 20, humidity: 18, ph: 7.2, rain: 78 } },
  { label: "Cotton belt", values: { n: 115, p: 46, k: 22, temp: 24, humidity: 79, ph: 6.9, rain: 82 } },
  { label: "Tropical orchard", values: { n: 22, p: 17, k: 31, temp: 27, humidity: 94, ph: 6.0, rain: 170 } },
];
