import { patientDirectory } from './model.mjs';
const directory = patientDirectory();
const search = document.querySelector('#search');
const list = document.querySelector('#records');
const patient = document.querySelector('#patient');
const result = document.querySelector('#result');

function refresh() {
  const entries = directory.search(search.value);
  list.replaceChildren(...entries.map(({ name, id, visits }) => {
    const row = document.createElement('li');
    row.textContent = id + ' · ' + name + ' · ' + (visits.join(' / ') || 'No visits');
    return row;
  }));
  if (!entries.length) {
    const row = document.createElement('li');
    row.textContent = 'No matching records.';
    list.append(row);
  }
}

patient.replaceChildren(...directory.search().map(({ id, name }) => new Option(name, id)));
search.addEventListener('input', refresh);
document.querySelector('#visit').addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  try {
    directory.addVisit(fields.get('patient'), fields.get('date'), fields.get('kind'));
    result.textContent = 'Demo visit saved for ' + fields.get('patient') + '.';
    refresh();
  } catch (error) {
    result.textContent = error.message;
  }
});
refresh();
