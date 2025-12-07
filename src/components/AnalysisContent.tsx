interface AnalysisContentProps {
  analysis: string;
  codeSnippet?: string;
}

export default function AnalysisContent({ analysis, codeSnippet }: AnalysisContentProps) {
  const renderContent = () => {
    const elements: JSX.Element[] = [];
    const lines = analysis.split('\n');
    let codeLines: string[] = [];
    let inCodeBlock = false;

    lines.forEach((line, idx) => {
      // Detect code blocks
      if (line.trim().startsWith('```')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          return;
        }
        // End of code block
        elements.push(
          <pre key={`code-${idx}`} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4 text-sm font-mono border border-gray-700">
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        inCodeBlock = false;
        codeLines = [];
      } else if (inCodeBlock) {
        codeLines.push(line);
      } else {
        // Handle markdown-style headers (** text **)
        if (line.includes('**') && line.trim()) {
          const headerMatch = line.match(/\*\*(.+?)\*\*:?/);
          if (headerMatch) {
            const headerText = headerMatch[1];
            const restOfLine = line.replace(headerMatch[0], '').trim();
            
            // Skip Fix Category and Priority headers (already shown as badges)
            if (headerText.includes('Fix Category') || headerText.includes('Priority')) {
              return;
            }
            
            // Determine header style based on content
            let headerStyle = 'text-lg font-bold text-gray-900 mt-6 mb-3 pb-2 border-b-2 border-indigo-200';
            let iconElement = null;
            
            if (headerText.includes('Root Cause')) {
              headerStyle = 'text-lg font-bold text-red-700 mt-6 mb-3 pb-2 border-b-2 border-red-200 flex items-center gap-2';
              iconElement = (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              );
            } else if (headerText.includes('Fix Details') || headerText.includes('Fix')) {
              headerStyle = 'text-lg font-bold text-green-700 mt-6 mb-3 pb-2 border-b-2 border-green-200 flex items-center gap-2';
              iconElement = (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              );
            }
            
            elements.push(
              <h3 key={`header-${idx}`} className={headerStyle}>
                {iconElement}
                {headerText}
              </h3>
            );
            
            // Add the rest of the line if exists
            if (restOfLine) {
              elements.push(
                <p key={`text-${idx}`} className="text-gray-700 mb-3 leading-relaxed pl-7">
                  {restOfLine}
                </p>
              );
            }
            return;
          }
        }
        
        // Regular text
        if (line.trim() && !line.trim().startsWith('---')) {
          // Check if it's a list item
          if (line.trim().startsWith('-')) {
            elements.push(
              <li key={`list-${idx}`} className="text-gray-700 mb-2 leading-relaxed ml-4">
                {line.trim().substring(1).trim()}
              </li>
            );
          } else {
            elements.push(
              <p key={`text-${idx}`} className="text-gray-700 mb-3 leading-relaxed">
                {line}
              </p>
            );
          }
        }
      }
    });

    // Handle remaining code block
    if (codeLines.length > 0) {
      elements.push(
        <pre key="code-final" className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4 text-sm font-mono border border-gray-700">
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
    }

    return elements;
  };

  return (
    <div className="space-y-2">
      {renderContent()}
      
      {/* Original Code Snippet */}
      {codeSnippet && codeSnippet.trim() && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-purple-700 mb-3 pb-2 border-b-2 border-purple-200 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Original Code
          </h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono border border-gray-700">
            <code>{codeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  );
}