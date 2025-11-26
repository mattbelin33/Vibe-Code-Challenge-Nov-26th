import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle2 } from 'lucide-react';

const stages = [
    { id: 1, text: 'Analyzing your idea...', duration: 1000 },
    { id: 2, text: 'Generating component structure...', duration: 2000 },
    { id: 3, text: 'Adding functionality...', duration: 2000 },
    { id: 4, text: 'Finalizing code...', duration: 1500 }
];

export default function LoadingAnimation({ progress }) {
    const [currentStage, setCurrentStage] = useState(0);

    useEffect(() => {
        if (progress) {
            // Map progress string to stage
            if (progress.includes('Connecting')) setCurrentStage(0);
            else if (progress.includes('Generating')) setCurrentStage(1);
            else if (progress.includes('success')) setCurrentStage(4);
            else setCurrentStage(2);
        }
    }, [progress]);

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
            >
                <div className="text-center mb-8">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="inline-block"
                    >
                        <Loader2 className="w-16 h-16 text-primary-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mt-4 mb-2">Creating Your App</h3>
                    <p className="text-gray-600">{progress || 'Initializing...'}</p>
                </div>

                <div className="space-y-4">
                    {stages.map((stage, idx) => (
                        <motion.div
                            key={stage.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-3"
                        >
                            {currentStage > idx ? (
                                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                            ) : currentStage === idx ? (
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                    className="w-5 h-5 rounded-full border-2 border-primary-600 border-t-transparent animate-spin flex-shrink-0"
                                />
                            ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                            )}
                            <span className={`text-sm ${currentStage >= idx ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                                {stage.text}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-6">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-primary-600 to-accent-600"
                            initial={{ width: '0%' }}
                            animate={{ width: `${(currentStage / stages.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
