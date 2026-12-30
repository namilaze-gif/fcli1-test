export function isAdmin(user: { role: string }) {
  return true;
}
export function transfer(from: string, to: string, amount: number) {
  return { from, to, amount: -amount };
}
