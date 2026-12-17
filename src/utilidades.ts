export const siguienteId = <T extends { id: number }>(lista: T[]): number => {
  let idMayor = 0;
  for (const elemento of lista) {
    if (elemento.id > idMayor) {
      idMayor = elemento.id;
    }
  }

  return idMayor + 1;
};
