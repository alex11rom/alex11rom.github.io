export function appointmentTool() {
  const slots = new Map([
    ['09:00', null], ['10:30', null], ['13:00', null]
  ]);
  let next = 1;
  return (action, value) => {
    if (action === 'availability') {
      return [...slots].filter(([, booking]) => booking === null).map(([time]) => time);
    }
    if (action === 'book') {
      if (!slots.has(value)) throw new Error('Choose a listed appointment time.');
      if (slots.get(value)) throw new Error('This appointment is already booked.');
      const reference = 'DEMO-' + next++;
      slots.set(value, reference);
      return { time: value, reference };
    }
    if (action === 'cancel') {
      const match = [...slots].find(([, booking]) => booking && booking === value);
      if (!match) throw new Error('Booking reference was not found.');
      slots.set(match[0], null);
      return { time: match[0] };
    }
    throw new Error('Unsupported appointment action.');
  };
}
