// Small models inside the MEDU1140 lectures
import { facts, mountModelsFrom, txt } from '../../shared/js/model-kit.js';

// name, age, arrival order, chance of survival without / with a ventilator (%), years expected if saved, frontline worker
const PEOPLE = [
  { n: 'Mrs. Ho', age: 78, came: 1, without: 20, chance: 45, years: 8 },
  { n: 'Ben', age: 24, came: 4, without: 30, chance: 80, years: 58 },
  { n: 'Mr. Lau', age: 55, came: 2, without: 5, chance: 20, years: 24 },
  { n: 'Nurse Yip', age: 41, came: 3, without: 35, chance: 85, years: 43, front: true }
];
const RULES = {
  first: ['First come, first served', p => -p.came, p => `arrived ${['', '1st', '2nd', '3rd', '4th'][p.came]}`, 'It treats everyone alike, but those who live near or have help get there first.'],
  sick: ['Sickest first', p => -p.without, p => `${p.without}% chance without it`, 'It helps those in most danger, but a machine may go to someone who will probably die anyway.'],
  young: ['Youngest first', p => -p.age, p => `age ${p.age}`, 'It favors people who have had the least life so far. Older patients lose every time.'],
  lives: ['Most lives', p => p.chance - p.without, p => `+${p.chance - p.without}% from it`, 'It puts machines where they change the result most. It says nothing about who was worst off.'],
  years: ['Most life-years', p => (p.chance - p.without) * p.years, p => `${p.years} years if saved`, 'It counts years as well as lives, so it works against old and disabled people.'],
  work: ['Usefulness', p => (p.front ? 1000 : 0) + p.chance, p => (p.front ? 'frontline worker' : 'not frontline'), 'A saved nurse can save others. The danger is sliding into judging whose life is worth more.']
};

export const MODELS = {
  triage: {
    title: 'Two ventilators, four patients', h: 286,
    task: 'Before you press a rule, decide who you would choose. Then find a rule that leaves out the youngest patient.',
    choices: [['rule', 'Choose by', Object.entries(RULES).map(([k, r]) => [k, r[0]])]],
    start: { rule: 'first' },
    draw({ rule }) {
      const [title, score, why, catchText] = RULES[rule];
      const got = [...PEOPLE].sort((a, b) => score(b) - score(a)).slice(0, 2);
      return {
        svg: PEOPLE.map((p, i) => {
          const on = got.includes(p), x = 8 + (i % 2) * 176, y = 8 + Math.floor(i / 2) * 138, c = on ? 'var(--accent)' : 'var(--ink-muted)';
          return `<rect x="${x}" y="${y}" width="168" height="130" rx="8" fill="color-mix(in srgb, ${c} ${on ? 16 : 4}%, var(--bg-sheet))" stroke="${c}" stroke-width="${on ? 2.5 : 1}"/>
            <circle cx="${x + 26}" cy="${y + 24}" r="9" fill="none" stroke="${c}" stroke-width="2"/><path d="M${x + 11} ${y + 53}a15 15 0 0 1 30 0" fill="none" stroke="${c}" stroke-width="2"/>
            ${txt(x + 54, y + 28, p.n, 'xp-strong')}${txt(x + 54, y + 48, `age ${p.age}`, 'xp-small')}
            ${txt(x + 12, y + 80, why(p), 'xp-small')}${txt(x + 12, y + 112, on ? 'Gets a ventilator' : 'Does not', on ? 'xp-strong' : 'xp-small xp-dim')}`;
        }).join(''),
        read: `${facts([['Rule', `<strong>${title}</strong>`], ['Chosen', got.map(p => p.n).join(', ')], ['Left out', PEOPLE.filter(p => !got.includes(p)).map(p => p.n).join(', ')]])}<p>${catchText}</p><p>The patients and numbers are invented for practice.</p>`
      };
    }
  }
};

export const mountModels = (root) => mountModelsFrom(MODELS, root);
