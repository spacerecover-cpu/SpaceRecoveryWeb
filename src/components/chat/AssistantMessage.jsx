import React from 'react';
import ReactMarkdown from 'react-markdown';

const components = {
  h1: ({ node, ...props }) => <h1 className="text-base font-bold text-gray-900 mt-3 mb-2 first:mt-0" {...props} />,
  h2: ({ node, ...props }) => <h2 className="text-sm font-bold text-gray-900 mt-3 mb-2 first:mt-0" {...props} />,
  h3: ({ node, ...props }) => <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-1 first:mt-0" {...props} />,
  p: ({ node, ...props }) => <p className="text-sm leading-relaxed text-gray-700 mb-2 last:mb-0" {...props} />,
  ul: ({ node, ...props }) => <ul className="text-sm text-gray-700 list-disc pl-5 mb-2 space-y-1" {...props} />,
  ol: ({ node, ...props }) => <ol className="text-sm text-gray-700 list-decimal pl-5 mb-2 space-y-1" {...props} />,
  li: ({ node, ...props }) => <li className="leading-relaxed text-gray-700" {...props} />,
  strong: ({ node, ...props }) => <strong className="font-semibold text-gray-900" {...props} />,
  em: ({ node, ...props }) => <em className="italic text-gray-600" {...props} />,
  a: ({ node, ...props }) => <a className="text-blue-600 underline hover:text-blue-700 break-all" target="_blank" rel="noopener noreferrer" {...props} />,
  code: ({ node, ...props }) => <code className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono text-gray-800" {...props} />,
  blockquote: ({ node, ...props }) => <blockquote className="border-l-2 border-blue-300 pl-3 italic text-gray-600 my-2" {...props} />,
  hr: () => <hr className="my-3 border-gray-200" />,
};

export default function AssistantMessage({ content }) {
  return (
    <div className="text-sm">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}