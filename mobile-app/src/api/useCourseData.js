import { useCallback, useEffect, useState } from 'react';
import { fetchModuleLessons, fetchModules } from './course';

export function useCourseData() {
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const modList = await fetchModules();
      setModules(modList);

      const buckets = await Promise.all(
        modList.map((module) => fetchModuleLessons(module.id))
      );

      const allLessons = [];
      buckets.forEach((list, index) => {
        const module = modList[index];
        list.forEach((lesson) => {
          allLessons.push({
            ...lesson,
            moduleTitle: module.title,
            moduleImageUrl: module.image_url || null,
            moduleColor: module.background_color || null
          });
        });
      });

      setLessons(allLessons);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { modules, lessons, loading, error, refresh };
}
