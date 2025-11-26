import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star, Eye, Code, Award } from 'lucide-react';
import { exampleApps } from '../data/examples';

export default function Gallery({ generatedApps, onSelectApp }) {
    const allApps = [...exampleApps, ...generatedApps];

    return (
        <section id="gallery" className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        Portfolio Showcase
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Examples of AI-powered applications I've built to demonstrate technical capabilities and product thinking
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allApps.map((app, idx) => (
                        <motion.div
                            key={app.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:border-purple-200"
                            onClick={() => onSelectApp(app)}
                        >
                            {/* Thumbnail/Preview */}
                            <div className="h-48 bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-100 flex items-center justify-center relative overflow-hidden">
                                <Code className="w-16 h-16 text-purple-400 opacity-30 group-hover:scale-110 transition-transform" />
                                {app.featured && (
                                    <div className="absolute top-3 right-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                                        <Award className="w-3 h-3" />
                                        Featured Work
                                    </div>
                                )}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                                    {app.name}
                                </h3>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                    {app.description}
                                </p>

                                <div className="flex items-center justify-between text-xs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                    </div>
                                    <button className="flex items-center gap-1 text-purple-600 hover:text-purple-700 font-semibold group-hover:gap-2 transition-all">
                                        <Eye className="w-3 h-3" />
                                        View Demo
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {allApps.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">Generate your first app using the demo above!</p>
                    </div>
                )}

                {/* Skills Highlight */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 p-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-100"
                >
                    <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
                        Technical Skills Demonstrated
                    </h3>
                    <div className="grid md:grid-cols-4 gap-6 text-center">
                        {[
                            { label: 'React & Modern JS', icon: '⚛️' },
                            { label: 'AI/ML Integration', icon: '🤖' },
                            { label: 'API Development', icon: '🔌' },
                            { label: 'UI/UX Design', icon: '🎨' }
                        ].map((skill, idx) => (
                            <div key={idx} className="p-4">
                                <div className="text-4xl mb-2">{skill.icon}</div>
                                <p className="font-semibold text-gray-700">{skill.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
