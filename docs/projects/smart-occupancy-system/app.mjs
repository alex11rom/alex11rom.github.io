import { occupancyMonitor } from './model.mjs';
const model = occupancyMonitor();
const result = document.querySelector('#result');
let time = 0;
function update(motion) {
  const { occupied, remaining } = model(time, motion);
  result.textContent = 't = ' + time + ' s · ' + (occupied ? 'Occupied (' + remaining + ' s left)' : 'Vacant');
}
document.querySelector('#motion').addEventListener('click', () => update(true));
document.querySelector('#advance').addEventListener('click', () => {
  time += 10;
  update(false);
});
update(false);
