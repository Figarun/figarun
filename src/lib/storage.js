import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  profile: "figarun_profile",
  pack: "figarun_pack", // "free" | "standard" | "premium"
  points: "figarun_points", // nombre entier pour premium
};

export async function saveProfile(profile) {
  await AsyncStorage.setItem(KEYS.profile, JSON.stringify(profile));
}
export async function getProfile() {
  const v = await AsyncStorage.getItem(KEYS.profile);
  return v ? JSON.parse(v) : null;
}

export async function savePack(pack) {
  await AsyncStorage.setItem(KEYS.pack, pack);
}
export async function getPack() {
  const v = await AsyncStorage.getItem(KEYS.pack);
  return v || "free";
}

export async function savePoints(n) {
  await AsyncStorage.setItem(KEYS.points, String(n));
}
export async function getPoints() {
  const v = await AsyncStorage.getItem(KEYS.points);
  return v ? Number(v) : 0;
}

export async function clearAll() {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}