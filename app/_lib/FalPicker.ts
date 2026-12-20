import poems from "../_Data/Poems.json";

export function getRandomFaal() {
  if (!Array.isArray(poems) || poems.length === 0) {
    throw new Error("No poems found in Poems.json");
  }

  const randomIndex = Math.floor(Math.random() * poems.length);

  return poems[randomIndex];
}
