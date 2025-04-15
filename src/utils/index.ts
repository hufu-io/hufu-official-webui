export const generateCustomId =(length: number = 12): string =>{
  const chars = 'abcdefghijklmnopqrstuvwxyz12345';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
