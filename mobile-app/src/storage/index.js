import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKMARKS_KEY = 'mrn:bookmarks';
const COMPLETED_KEY = 'mrn:completed';
const AUTH_KEY = 'mrn:auth';

async function getList(key) {
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

async function setList(key, list) {
  await AsyncStorage.setItem(key, JSON.stringify(list));
  return list;
}

export async function getBookmarks() {
  return getList(BOOKMARKS_KEY);
}

export async function toggleBookmark(lessonId) {
  const current = await getBookmarks();
  const exists = current.includes(lessonId);
  const next = exists ? current.filter((id) => id !== lessonId) : [...current, lessonId];
  return setList(BOOKMARKS_KEY, next);
}

export async function getCompleted() {
  return getList(COMPLETED_KEY);
}

export async function toggleCompleted(lessonId) {
  const current = await getCompleted();
  const exists = current.includes(lessonId);
  const next = exists ? current.filter((id) => id !== lessonId) : [...current, lessonId];
  return setList(COMPLETED_KEY, next);
}

export async function clearLocalData() {
  await AsyncStorage.multiRemove([BOOKMARKS_KEY, COMPLETED_KEY, AUTH_KEY]);
}

export async function getAuthStatus() {
  const value = await AsyncStorage.getItem(AUTH_KEY);
  return value === 'true';
}

export async function setAuthStatus(isLoggedIn) {
  await AsyncStorage.setItem(AUTH_KEY, isLoggedIn ? 'true' : 'false');
}
