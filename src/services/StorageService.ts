import localforage from 'localforage';
import { useAppStore } from '../stores/appStore';

const STATE_KEY = 'appState';

export async function saveState() {
  const state = useAppStore.getState();
  await localforage.setItem(STATE_KEY, state);
}

export async function loadState() {
  const state = await localforage.getItem(STATE_KEY);
  if (state) {
    useAppStore.setState(state as any, true);
  }
}

export async function exportState() {
  const state = useAppStore.getState();
  const dataStr = JSON.stringify(state, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `time-management-app-backup-${new Date().toISOString()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function importState(file: File) {
  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const importedState = JSON.parse(event.target?.result as string);
      // Basic validation to ensure it's a valid state structure
      if (importedState.tasks && importedState.timeBlocks && importedState.settings) {
        useAppStore.setState(importedState, true);
        alert('State imported successfully!');
      } else {
        alert('Invalid file format.');
      }
    } catch (e) {
      alert('Error parsing file.');
      console.error(e);
    }
  };
  reader.readAsText(file);
}
