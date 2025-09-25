export function loadHistory() {
  return JSON.parse(localStorage.getItem('history') || '[]');
}

export function saveHistory(next: any) {
  localStorage.setItem('history', JSON.stringify(next));
}
