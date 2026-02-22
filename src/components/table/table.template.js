const CODES = {
  A: 65,
  Z: 90
};

function createCell(index) {
  return `<div class="cell" contenteditable>

          </div>`;
}

function createCol(index) {
  return `
    <div class="column">
      ${String.fromCharCode(CODES.A + index)}
    </div>
  `;
}

function createRow(index, content) {
  return `
    <div class="row">
      <div class="row-info">${index !== null ? index + 1 : ''}</div>
      <div class="row-data">${content}</div>
    </div>
  `;
}

export function createTable(rowsCount = 15) {
  const colsCount = CODES.Z - CODES.A + 1;
  const rows = [];

  const cols = new Array(colsCount)
      .fill('')
      .map((_, index) => createCol(index));

  rows.push(createRow(null, cols.join('')));

  for (let i = 0; i < rowsCount; i++) {
    const cells = new Array(colsCount)
        .fill('')
        .map((_, index) => createCell(index))
        .join('');
    rows.push(createRow(i, cells));
  }


  return rows.join('');
}
