// Unit tests for the due-soon banner logic (src/views/pages/courses/due-soon.js).
const { expect } = require('chai');
const { daysUntil, dueSoon, dueLabel } = require('../src/views/pages/courses/due-soon.js');

describe('Due-soon banner', () => {
  const today = new Date(2026, 11, 3); // Dec 3, 2026, local time

  it('counts whole days until a due date', () => {
    expect(daysUntil('2026-12-03', today)).to.equal(0);
    expect(daysUntil('2026-12-04', today)).to.equal(1);
    expect(daysUntil('2027-01-01', today)).to.equal(29);
    expect(daysUntil('2026-12-01', today)).to.equal(-2);
  });

  it('keeps only unfinished deadlines due in the next 3 days, soonest first', () => {
    const deadlines = [
      { id: 1, title: 'Later', dueDate: '2026-12-10', completed: false },
      { id: 2, title: 'In 3 days', dueDate: '2026-12-06', completed: false },
      { id: 3, title: 'Today', dueDate: '2026-12-03', completed: false },
      { id: 4, title: 'Done tomorrow', dueDate: '2026-12-04', completed: true },
      { id: 5, title: 'Overdue', dueDate: '2026-12-01', completed: false },
    ];
    expect(dueSoon(deadlines, today).map((d) => d.id)).to.deep.equal([3, 2]);
  });

  it('returns an empty list when nothing is due soon', () => {
    expect(dueSoon([], today)).to.deep.equal([]);
  });

  it('labels today, tomorrow and later days', () => {
    expect(dueLabel(0)).to.equal('Due today');
    expect(dueLabel(1)).to.equal('Due tomorrow');
    expect(dueLabel(3)).to.equal('Due in 3 days');
  });
});
