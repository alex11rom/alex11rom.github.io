const seed = [
  { id: 'P-101', name: 'Demo Patient A', visits: ['2026-01-03 — Intake'] },
  { id: 'P-102', name: 'Demo Patient B', visits: [] },
  { id: 'P-103', name: 'Demo Patient C', visits: ['2026-01-08 — Follow-up'] }
];

export function patientDirectory(initial = seed) {
  const records = new Map(initial.map(record => [record.id, structuredClone(record)]));
  return {
    search(query = '') {
      const term = query.trim().toLowerCase();
      return [...records.values()]
        .filter(({ id, name }) => (id + ' ' + name).toLowerCase().includes(term))
        .map(record => structuredClone(record));
    },
    addVisit(id, date, kind) {
      const record = records.get(id);
      if (!record) throw new Error('Patient record was not found.');
      if (!['Intake', 'Follow-up', 'Review'].includes(kind)) throw new Error('Select a visit type.');
      const parsed = new Date(date + 'T00:00:00Z');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) ||
          parsed.toISOString().slice(0, 10) !== date) throw new Error('Enter a valid visit date.');
      const visit = date + ' — ' + kind;
      if (record.visits.includes(visit)) throw new Error('This visit is already recorded.');
      record.visits.push(visit);
      record.visits.sort();
      return structuredClone(record);
    }
  };
}
