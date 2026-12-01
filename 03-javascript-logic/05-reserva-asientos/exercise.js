export function canReserve(requestedSeats, occupiedSeats, maxSeatsPerBooking) {
  // 1. Comprobar que se ha solicitado al menos un asiento
  if (requestedSeats.length === 0) {
    return {
      ok: false,
      reason: 'Debes seleccionar al menos un asiento.',
    };
  }

  // 2. Comprobar el límite máximo de asientos
  if (requestedSeats.length > maxSeatsPerBooking) {
    return {
      ok: false,
      reason: `No puedes reservar más de ${maxSeatsPerBooking} asientos.`,
    };
  }

  // 3. Comprobar que no hay asientos duplicados
  const uniqueSeats = new Set(requestedSeats);

  if (uniqueSeats.size !== requestedSeats.length) {
    return {
      ok: false,
      reason: 'Has seleccionado el mismo asiento más de una vez.',
    };
  }

  // 4. Comprobar que ningún asiento está ocupado
  const occupiedSeat = requestedSeats.find((seat) => occupiedSeats.includes(seat));

  if (occupiedSeat) {
    return {
      ok: false,
      reason: `El asiento ${occupiedSeat} ya está ocupado.`,
    };
  }

  return {
    ok: true,
  };
}
