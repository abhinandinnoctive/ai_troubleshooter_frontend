function AiResponseCard({ analysis, functionName }) {
  if (!analysis) return null;

  return (
    <div className="w-[90%] mx-auto mt-8 mb-8 animate-fadeIn">
      <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl shadow-2xl border border-indigo-100 overflow-hidden">
        {/* Header Section */}
        {/* <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white tracking-tight">AI Analysis</h2>
              <p className="text-indigo-100 text-sm mt-1">Intelligent code insights and recommendations</p>
            </div>
          </div>
        </div> */}

        {/* Content Section */}
        <div className="p-8">
          {functionName && (
            <div className="mb-6 bg-white rounded-xl p-5 shadow-md border border-indigo-100">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">Function</span>
              </div>
              <p className="text-2xl font-bold text-gray-800 font-mono">{functionName}</p>
            </div>
          )}

          <div className="bg-white rounded-xl p-6 shadow-md border border-purple-100">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Analysis Report</span>
            </div>
            <div className="space-y-3">
              {analysis.split("\n").map((line, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <p className="text-gray-700 leading-relaxed text-lg flex-1">
                    {line || "\u00A0"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        {/* <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-4 border-t border-indigo-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Powered by AI
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-gray-600">Analysis Complete</span>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default AiResponseCard;
