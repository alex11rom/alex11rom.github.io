import { appointmentTool } from './model.mjs';
const tool = appointmentTool();
const slots = document.querySelector('#slot');
const result = document.querySelector('#result');
const booking = document.querySelector('#booking');

function refresh() {
  const available = tool('availability');
  slots.replaceChildren(...available.map(time => new Option(time, time)));
  booking.querySelector('button').disabled = available.length === 0;
}

booking.addEventListener('submit', event => {
  event.preventDefault();
  const receipt = tool('book', slots.value);
  document.querySelector('#reference').value = receipt.reference;
  result.textContent = 'تم الحجز — Booked ' + receipt.time + ' · ' + receipt.reference;
  refresh();
});

document.querySelector('#cancel').addEventListener('submit', event => {
  event.preventDefault();
  try {
    const receipt = tool('cancel', document.querySelector('#reference').value.trim());
    result.textContent = 'تم الإلغاء — Cancelled ' + receipt.time;
    refresh();
  } catch (error) {
    result.textContent = error.message;
  }
});
refresh();
