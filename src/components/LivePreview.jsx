import React, { useRef, useEffect } from 'react';
import { Maximize2, RefreshCw } from 'lucide-react';

export default function LivePreview({ code, appName }) {
    const iframeRef = useRef(null);

    useEffect(() => {
        if (code && iframeRef.current) {
            const iframeDoc = iframeRef.current.contentDocument;

            const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: system-ui, -apple-system, sans-serif;
    }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${code}
    
    const root = ReactDOM.createRoot(document.getElementById('root'));
    // Extract component name from code
    const componentMatch = \`${code}\`.match(/function\\s+(\\w+)/);
    const ComponentName = componentMatch ? componentMatch[1] : 'App';
    const Component = eval(ComponentName);
    root.render(<Component />);
  </script>
</body>
</html>`;

            iframeDoc.open();
            iframeDoc.write(html);
            iframeDoc.close();
        }
    }, [code]);

    const refresh = () => {
        if (iframeRef.current) {
            iframeRef.current.src = iframeRef.current.src;
        }
    };

    const openFullscreen = () => {
        if (iframeRef.current) {
            iframeRef.current.requestFullscreen?.();
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-semibold text-gray-700">Live Preview</h3>
                <div className="flex gap-2">
                    <button
                        onClick={refresh}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        title="Refresh"
                    >
                        <RefreshCw className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                        onClick={openFullscreen}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        title="Fullscreen"
                    >
                        <Maximize2 className="w-4 h-4 text-gray-600" />
                    </button>
                </div>
            </div>
            <div className="bg-white p-4">
                <iframe
                    ref={iframeRef}
                    title={appName || 'App Preview'}
                    className="w-full h-[600px] border-2 border-gray-100 rounded-lg"
                    sandbox="allow-scripts"
                />
            </div>
        </div>
    );
}
