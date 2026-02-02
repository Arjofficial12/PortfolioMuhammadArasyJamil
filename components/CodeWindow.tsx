import React, { useState, useEffect } from 'react';

const codeSnippet = `
class NeuralArchitect(Engineer):
    def __init__(self):
        self.stack = ["Python", "TensorFlow", "React"]
        self.mission = "Architect Intelligence"

    def deploy_agent(self, context):
        """Deploy autonomous agent"""
        agent = Agent(
            model="gemini-pro",
            rag_enabled=True,
            tools=[FinancialTools, WebSearch]
        )
        return agent.execute(context)

# Initializing System...
engineer = NeuralArchitect()
print(engineer.mission)
`;

const CodeWindow: React.FC = () => {
  const [displayedCode, setDisplayedCode] = useState("");
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedCode(codeSnippet.slice(0, index));
      index++;
      if (index > codeSnippet.length) {
        clearInterval(interval);
      }
    }, 30); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl overflow-hidden bg-[#0d1117] border border-white/10 shadow-2xl font-mono text-xs md:text-sm relative group">
      {/* Window Header */}
      <div className="bg-[#161b22] px-4 py-2 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
        </div>
        <span className="ml-2 text-slate-500 text-[10px]">main.py</span>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-slate-300 leading-relaxed">
          <code dangerouslySetInnerHTML={{ 
            __html: displayedCode
              .replace(/class/g, '<span class="text-red-400">class</span>')
              .replace(/def/g, '<span class="text-purple-400">def</span>')
              .replace(/self/g, '<span class="text-blue-400">self</span>')
              .replace(/return/g, '<span class="text-purple-400">return</span>')
              .replace(/print/g, '<span class="text-yellow-400">print</span>')
              .replace(/"(.*?)"/g, '<span class="text-green-400">"$1"</span>')
           }}>
          </code>
          <span className="animate-pulse inline-block w-2 h-4 bg-blue-500 ml-1 align-middle"></span>
        </pre>
      </div>

      {/* Glowing border effect */}
      <div className="absolute inset-0 border border-blue-500/0 group-hover:border-blue-500/20 transition-colors pointer-events-none rounded-xl"></div>
    </div>
  );
};

export default CodeWindow;