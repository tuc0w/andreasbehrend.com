/** Volle Jahre seit dem Geburtstag (YYYY-MM-DD), berechnet beim Build. */
export function yearsSince(birthday: string, now = new Date()): number {
  const [year, month, day] = birthday.split("-").map(Number);
  const hadBirthday =
    now.getMonth() + 1 > month ||
    (now.getMonth() + 1 === month && now.getDate() >= day);
  return now.getFullYear() - year - (hadBirthday ? 0 : 1);
}
