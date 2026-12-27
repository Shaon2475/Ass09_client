'use client';
import { useEffect, useState } from 'react';
const KEY = 'pm-compare';
export function useCompare() {
  const [ids, setIds] = useState([]);
  useEffect(() => { try { setIds(JSON.parse(localStorage.getItem(KEY)) || []); } catch {} }, []);
  const save = (n) => { setIds(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} };
  return { ids, add: (id) => (ids.includes(id) ? true : ids.length >= 3 ? false : (save([...ids, id]), true)), remove: (id) => save(ids.filter((i) => i !== id)) };
}
