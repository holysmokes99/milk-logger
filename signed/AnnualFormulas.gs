function fillAnnualFormulas_(sheet,days) {
  if (![365,366].includes(days)) throw Error('Invalid year length');
  const sum = '=R[0]C[-2]+R[0]C[-1]';
  for (const col of [4,6,13,16]) {
    const range = sheet.getRange(3,col,days,1);
    const formulas = range.getFormulasR1C1(), values = range.getValues();
    for (let i=0; i<days;) {
      if (formulas[i][0] || values[i][0] !== '') { i++; continue; }
      const start=i++;
      if (col>6 || start>0) {
        while (i<days && !formulas[i][0] && values[i][0]==='') i++;
      }
      const target=sheet.getRange(start+3,col,i-start,1);
      if (!target.isBlank()) throw Error('Cells changed during setup');
      target.setFormulaR1C1(col>6 ? sum : start===0 ? '=R[0]C[-1]' : '=R[0]C[-1]+R[-1]C[0]');
    }
  }
}