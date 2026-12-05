import { useEffect, useState } from 'react';
import { settingsApi } from '../utils/api';

// Phone number from admin settings, fetched once and shared across components.
let cache = null;
let pending = null;

export default function usePhone() {
  const [phone, setPhone] = useState(cache || '');
  useEffect(() => {
    if (cache !== null) return;
    pending = pending || settingsApi.get()
      .then(({ data }) => { cache = data?.data?.phone || ''; return cache; })
      .catch(() => { cache = ''; return ''; });
    let alive = true;
    pending.then((p) => alive && setPhone(p));
    return () => { alive = false; };
  }, []);
  return phone;
}
