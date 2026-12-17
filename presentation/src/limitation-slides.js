import document from '../../rigs/agentic-mob-programming/agentic-mob-programming-avgransningar.md?raw';

function plainText(markdown) {
  return markdown.replaceAll('**', '').trim();
}

function readTable(lines) {
  const [headers, , ...rows] = lines.map(line => line.slice(1, -1).split('|').map(plainText));
  return { headers, rows };
}

function readSection(section) {
  const [title, ...lines] = section.trim().split('\n');
  const blocks = lines.join('\n').trim().split(/\n\s*\n/).filter(Boolean);
  const tableBlock = blocks.find(block => block.startsWith('|'));
  const prose = blocks.filter(block => !block.startsWith('|')).map(plainText);

  if (tableBlock) {
    return { title, table: readTable(tableBlock.split('\n')), prose };
  }

  if (title === 'Klassificering') {
    const rows = lines.filter(line => line.startsWith('- ')).map(line => plainText(line.slice(2)).split(' – '));
    return { title, table: { headers: ['Bedömning', 'Innebörd'], rows } };
  }

  if (prose.length === 0) {
    return {
      title,
      table: { headers: ['Förslag'], rows: [['11. Minimal nödvändig administration och informationsduplicering']] },
    };
  }

  return { title, table: { headers: ['Ställningstagande'], rows: prose.map(point => [point]) } };
}

export const limitationSlides = document
  .replace(/\r\n/g, '\n')
  .replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, '')
  .split(/^#{2,3} /m)
  .slice(1)
  .map(readSection);
