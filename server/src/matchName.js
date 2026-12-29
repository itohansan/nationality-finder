// Lowercase and remove accents and punctuation, so "Beyoncé" matches "beyonce".
const normalizeName = (name) =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// API Ninjas matches any part of a name, so "adele" also returns "madeleine albright".
// Keep exact matches. If there are none, keep names that contain every searched word
// as a whole word, so "ronaldo" still finds "cristiano ronaldo".
export function findMatches(people, searchName) {
  const target = normalizeName(searchName);
  if (!target) return [];

  const exact = people.filter((person) => normalizeName(person.name) === target);
  if (exact.length > 0) return exact;

  const words = target.split(" ");
  return people.filter((person) => {
    const parts = normalizeName(person.name).split(" ");
    return words.every((word) => parts.includes(word));
  });
}
