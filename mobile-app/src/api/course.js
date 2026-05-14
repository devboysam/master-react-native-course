import { apiGet } from './client';

export async function fetchModules() {
  const res = await apiGet('/api/modules');
  return res.data || [];
}

export async function fetchModuleLessons(moduleId) {
  const res = await apiGet(`/api/modules/${moduleId}/lessons`);
  return res.data || [];
}

export async function fetchLesson(lessonId) {
  const res = await apiGet(`/api/lessons/${lessonId}`);
  return res.data || null;
}

export async function fetchAppContent() {
  const res = await apiGet('/api/app-content');
  return res.data || null;
}
