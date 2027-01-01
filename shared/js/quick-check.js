// One exam-style question at the end of a lecture, with its answer folded away
const letter = (i) => String.fromCharCode(65 + i);
export const quickCheck = (q) => q && {
  id: 'sec-quick', title: 'Exam-style question',
  html: `<p>${q.q}</p><ol class="quick-opts" type="A">${q.options.map(o => `<li>${o}</li>`).join('')}</ol>
    <details class="fold"><summary>Show the answer</summary><div><p><strong>${letter(q.ans)}. ${q.options[q.ans]}</strong></p><p>${q.explain || q.why || ''}</p></div></details>`,
  print: { kind: 'pearl', title: 'Exam-style question', body: `${q.q} Answer: ${q.options[q.ans]}. ${q.explain || q.why || ''}` }
};
