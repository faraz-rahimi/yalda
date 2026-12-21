import poems from "../_Data/Poems.json";

export function getRandomFaal() {
  if (!Array.isArray(poems) || poems.length === 0) {
    throw new Error("هیچ شعری در Poems.json پیدا نشد");
  }

  const randomIndex = Math.floor(Math.random() * poems.length);

  return poems[randomIndex];
}
