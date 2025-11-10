export function addition(a,b){ return a+b; }
export function subtraction(a,b){ return a-b; }
export function multiplication(a,b){ return a*b; }
export function division(a,b){ return a/b; }
export function exponentiation(a,b){ return Math.pow(a,b); }
export function percentage(percent,value){ return (percent/100)*value; }
export function squareRoot(a){ return a<0 ? NaN : Math.sqrt(a); }

export const operationsMap = {
  '+': addition,
  '-': subtraction,
  'x': multiplication,
  '÷': division,
  '√': squareRoot,
  'xʸ': exponentiation,
  '%': percentage
};
