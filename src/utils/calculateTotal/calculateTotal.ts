function calculateTotal(amounts: string): number {
  if (!amounts || amounts.trim() === '') {
    return 0;
  }

  return amounts
    .split(/[\n,]+/) 
    .map(str => str.trim()) 
    .filter(str => str !== '') 
    .map(str => parseFloat(str)) 
    .filter(num => !isNaN(num)) 
    .reduce((sum, num) => sum + num, 0); 
}