import { classify } from './model.mjs';
const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('submit', event => {
  event.preventDefault();
  const features = Array.from(form.querySelectorAll('input'), field => field.valueAsNumber);
  const prediction = classify(features);
  result.textContent = prediction.label + ' · distance ' + prediction.distance.toFixed(3);
});
