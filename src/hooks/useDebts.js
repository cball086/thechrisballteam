import { useState, useEffect } from 'react';

const STORAGE_KEY = 'debt-tracker-debts';
const SETTINGS_KEY = 'debt-tracker-settings';

const defaultSettings = {
  strategy: 'avalanche',
  extraPayment: 0,
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useDebts() {
  const [debts, setDebts] = useState(() => loadFromStorage(STORAGE_KEY, []));
  const [settings, setSettings] = useState(() => loadFromStorage(SETTINGS_KEY, defaultSettings));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  function addDebt(debt) {
    setDebts((prev) => [...prev, { ...debt, id: crypto.randomUUID() }]);
  }

  function updateDebt(id, updates) {
    setDebts((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }

  function deleteDebt(id) {
    setDebts((prev) => prev.filter((d) => d.id !== id));
  }

  function updateSettings(updates) {
    setSettings((prev) => ({ ...prev, ...updates }));
  }

  return { debts, settings, addDebt, updateDebt, deleteDebt, updateSettings };
}
