const todas = import.meta.glob('../assets/*.{jpg,webp}', { eager: true, import: 'default' });
/** Devolve a imagem de src/assets pelo nome do ficheiro. */
export const imagem = (nome) => {
  const f = todas[`../assets/${nome}`];
  if (!f) throw new Error(`Falta a imagem src/assets/${nome}`);
  return f;
};
