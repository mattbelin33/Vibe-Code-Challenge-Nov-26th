import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Download, Share2, Check, Eye, Code2 } from 'lucide-react';

export default function CodePanel({ code, appName, appId }) {
    const [copied, setCopied] = useState(false);
    const [activeTab, setActiveTab] = useState('code');

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadCode = () => {
        const blob = new Blob([code], { type: 'text/javascript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${appName || 'component'}.jsx`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const shareApp = () => {
        const shareUrl = `${window.location.origin}?app=${appId}`;
        navigator.clipboard.writeText(shareUrl);
        alert('Share link copied to clipboard!');
    };

    return (
        <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center justify-between">
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('code')}
                        className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'code' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Code2 className="w-4 h-4" />
                        Code
                    </button>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={copyToClipboard}
                        className="p-2 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-2 text-gray-300 hover:text-white"
                        title="Copy code"
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span className="text-sm">{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                    <button
                        onClick={downloadCode}
                        className="p-2 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-2 text-gray-300 hover:text-white"
                        title="Download code"
                    >
                        <Download className="w-4 h-4" />
                        <span className="text-sm">Download</span>
                    </button>
                    {appId && (
                        <button
                            onClick={shareApp}
                            className="p-2 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-2 text-gray-300 hover:text-white"
                            title="Share app"
                        >
                            <Share2 className="w-4 h-4" />
                            <span className="text-sm">Share</span>
                        </button>
                    )}
                </div>
            </div>
            <div className="overflow-auto max-h-[600px]">
                <SyntaxHighlighter
                    language="jsx"
                    style={vscDarkPlus}
                    showLineNumbers
                    customStyle={{
                        margin: 0,
                        borderRadius: 0,
                        fontSize: '14px'
                    }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}
