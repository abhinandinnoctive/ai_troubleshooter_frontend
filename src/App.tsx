import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import AnalysisContent from "./components/AnalysisContent";

interface AnalysisData {
  function_name: string;
  error_log: string;
  code_snippet: string;
  issue_type: string;
  ai_analysis: string;
  fix_category?: string;  // OPERATIONAL or CODE
  priority?: string;  // HIGH, MEDIUM, LOW
  timestamp?: string;
  status: string;
}

function App() {
  const [aiAnalysisList, setAiAnalysisList] = useState<AnalysisData[]>([]);
  const [selectedItem, setSelectedItem] = useState<AnalysisData | null>(null);
  const socketUrl = "http://localhost:5055";

  // Load existing analyses from database
  useEffect(() => {
    const loadAnalyses = async () => {
      try {
        const response = await fetch(`${socketUrl}/analyses?limit=50`);
        if (response.ok) {
          const result = await response.json();
          if (result.status === 'success' && result.data) {
            setAiAnalysisList(result.data);
            console.log(`💾 Loaded ${result.data.length} analyses from database`);
          }
        }
      } catch (error) {
        console.error('❌ Failed to load analyses:', error);
      }
    };

    loadAnalyses();
  }, []);

  // WebSocket connection
  useEffect(() => {
    const socket = io(socketUrl);

    socket.on("connect", () => {
      console.log("✅ Connected to AI Troubleshooter WebSocket");
    });

    socket.on("ai_analysis", (data) => {
      console.log("📩 Received AI Analysis:", data);
      const dataWithTimestamp = {
        ...data,
        timestamp: new Date().toISOString()
      };
      setAiAnalysisList((prev) => [dataWithTimestamp, ...prev]);
    });

    socket.on("disconnect", () => {
      console.log("❌ Disconnected from AI Troubleshooter WebSocket");
    });

    return () => socket.disconnect();
  }, []);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityColor = (type: string) => {
    if (type === 'error') return 'from-red-500 to-rose-600';
    if (type === 'warning') return 'from-yellow-500 to-orange-600';
    return 'from-blue-500 to-indigo-600';
  };

  const getSeverityBg = (type: string) => {
    if (type === 'error') return 'bg-red-50 border-red-200';
    if (type === 'warning') return 'bg-yellow-50 border-yellow-200';
    return 'bg-blue-50 border-blue-200';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">AI Troubleshooter</h1>
              <p className="text-gray-600 text-sm">Real-time error analysis and debugging assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Error Cards Grid */}
      <div className="max-w-7xl mx-auto">
        {aiAnalysisList.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-gray-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">Waiting for AI analysis...</p>
            <p className="text-gray-400 text-sm mt-2">Errors will appear here when detected</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiAnalysisList.map((item, index) => {
              const errorPreview = item.error_log?.split('\n')[0].substring(0, 80) + (item.error_log?.length > 80 ? '...' : '') || 'No error message';
              
              return (
                <div
                  key={index}
                  onClick={() => setSelectedItem(item)}
                  className={`${getSeverityBg(item.issue_type)} border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`bg-gradient-to-br ${getSeverityColor(item.issue_type)} p-2 rounded-lg flex-shrink-0`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-800 truncate group-hover:text-indigo-600 transition-colors">
                          {item.function_name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {item.timestamp && formatTime(item.timestamp)}
                        </p>
                      </div>
                    </div>
                    {item.fix_category ? (
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase flex-shrink-0 flex items-center gap-1.5 ${
                        item.fix_category === 'OPERATIONAL' 
                          ? 'bg-blue-500 text-white shadow-md' 
                          : 'bg-purple-500 text-white shadow-md'
                      }`}>
                        {item.fix_category === 'OPERATIONAL' ? (
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        ) : (
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        )}
                        {item.fix_category}
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs font-semibold uppercase flex-shrink-0 bg-gray-100 text-gray-600">
                        {item.fix_category}
                      </span>
                    )}
                  </div>

                  <div className="bg-white/60 rounded-lg p-3 mb-3">
                    <p className="text-sm text-gray-700 line-clamp-2">{errorPreview}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span>View Details</span>
                    </div>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50" onClick={() => setSelectedItem(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className={`bg-gradient-to-r ${getSeverityColor(selectedItem.issue_type)} px-8 py-6`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedItem.function_name}</h2>
                    <p className="text-white/80 text-sm mt-1">
                      {selectedItem.timestamp && formatTime(selectedItem.timestamp)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-2 transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-120px)] p-8">
              {/* Error Log */}
              {selectedItem.error_log && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Error Message
                  </h3>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                    <pre className="text-sm text-red-800 whitespace-pre-wrap font-mono">{selectedItem.error_log}</pre>
                  </div>
                </div>
              )}

              {/* AI Analysis */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  AI Analysis & Recommendations
                </h3>
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
                  <AnalysisContent 
                    analysis={selectedItem.ai_analysis} 
                    codeSnippet={selectedItem.code_snippet}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
