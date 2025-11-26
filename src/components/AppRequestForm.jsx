import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Lightbulb } from 'lucide-react';

const examplePrompts = [
    "A customer feedback dashboard with sentiment analysis",
    "A project timeline tracker with Gantt chart visualization",
    "A team collaboration tool with real-time updates",
    "An analytics dashboard with KPI tracking"
];

export default function AppRequestForm({ onSubmit, isLoading }) {
    const [prompt, setPrompt] = useState('');
    const [showExamples, setShowExamples] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (prompt.trim()) {
            onSubmit(prompt);
        }
    };

    const useExample = (example) => {
        setPrompt(example);
        setShowExamples(false);
    };

    return (
        <section id="challenge" className="py-20 px-6 bg-white">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        Interactive Demo: AI-Powered Development
                    </h2>
                    <p className="text-lg text-gray-600">
                        See how I leverage AI to rapidly prototype and validate product ideas
                    </p>
                </motion.div>

                <motion.form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Describe a Product Feature or App Concept
                        </label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Example: A real-time analytics dashboard for tracking user engagement metrics with customizable widgets and export functionality..."
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                            rows={4}
                            disabled={isLoading}
                        />
                        <div className="flex justify-between items-center mt-2">
                            <span className="text-sm text-gray-500">
                                {prompt.length} characters
                            </span>
                            {prompt.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => setPrompt('')}
                                    className="text-sm text-gray-500 hover:text-gray-700 font-medium"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    <AnimatePresence>
                        {showExamples && prompt.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-6"
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <Lightbulb className="w-4 h-4 text-purple-500" />
                                    <span className="text-sm font-semibold text-gray-700">
                                        Professional Examples:
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {examplePrompts.map((example, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => useExample(example)}
                                            className="px-4 py-2 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 text-sm rounded-lg transition-all"
                                        >
                                            {example}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        type="submit"
                        disabled={!prompt.trim() || isLoading}
                        className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Generating with AI...
                            </>
                        ) : (
                            <>
                                <Send className="w-5 h-5" />
                                Generate Live Demo
                            </>
                        )}
                    </button>

                    <p className="text-xs text-gray-500 text-center mt-4">
                        This demonstrates my ability to integrate AI APIs and build interactive prototypes
                    </p>
                </motion.form>
            </div>
        </section>
    );
}
