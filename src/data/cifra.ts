/** Da formato español a las cifras de los casos: "-91%" → "−91 %", "99.9%" → "99,9 %". */
export const cifra = (v: string) =>
  v.replace(/^-/, "−").replace(/(\d)\.(\d)/, "$1,$2").replace(/(\d)%/, "$1\u00a0%");
