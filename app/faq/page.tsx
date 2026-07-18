import InnerPage from '@/components/layout/InnerPage';

const questions = [
  {
    question: 'What shapes your design approach?',
    answer: 'I look for the intersection of clarity, usefulness, and visual character. The goal is an interface that feels considered without making the user work harder.',
  },
  {
    question: 'How do you start a new project?',
    answer: 'I begin by understanding the problem, the audience, and what a successful outcome means. From there I move through references, structure, prototypes, and focused iterations.',
  },
  {
    question: 'Do you work across design and development?',
    answer: 'Yes. I enjoy moving between interface decisions and implementation because it helps preserve intent while keeping ideas grounded in what can actually be built.',
  },
  {
    question: 'What tools are in your workflow?',
    answer: 'The exact toolkit changes, but it often includes Figma, React, Next.js, TypeScript, Tailwind CSS, Git, and visual tools for 3D or motion when the project benefits from them.',
  },
  {
    question: 'What makes a project successful?',
    answer: 'A successful project solves the right problem, communicates clearly, and keeps working after the launch moment. Visual quality matters, but usefulness and measurable impact matter more.',
  },
];

export default function FAQPage() {
  return (
    <InnerPage
      index="12"
      eyebrow="FAQ"
      title="A few useful answers before we begin."
      intro="Common questions about my process, tools, and the way I approach collaborative work."
    >
      <div className="faq-list">
        {questions.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary><span className="detail-number">{String(index + 1).padStart(2, '0')}</span><strong>{item.question}</strong><i aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </InnerPage>
  );
}
