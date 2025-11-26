import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code, Wand2, Briefcase, TrendingUp, Zap } from 'lucide-react';

export default function Hero({ onGetStarted }) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60"
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -100, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60"
                    animate={{
                        x: [0, -100, 0],
                        y: [0, 100, 0],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50"
                    animate={{
                        x: [-100, 100, -100],
                        y: [-50, 50, -50],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-xl mb-8"
                        animate={{
                            boxShadow: [
                                "0 10px 40px rgba(139, 92, 246, 0.4)",
                                "0 10px 60px rgba(59, 130, 246, 0.6)",
                                "0 10px 40px rgba(139, 92, 246, 0.4)"
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <Briefcase className="w-5 h-5" />
                        <span className="text-sm font-semibold">Product Manager & AI Specialist</span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-black mb-6"
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                        style={{
                            backgroundImage: "linear-gradient(90deg, #8B5CF6, #3B82F6, #06B6D4, #8B5CF6)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                        }}
                    >
                        Building AI-Powered Products
                    </motion.h1>

                    <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-4 max-w-3xl mx-auto">
                        Transforming Ideas into Scalable Solutions
                    </p>

                    <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Experienced PM specializing in AI/ML product development, with a proven track record
                        of shipping innovative solutions that drive business growth and user engagement.
                    </p>

                    {/* Key Skills */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-3xl mx-auto">
                        {[
                            'Product Strategy',
                            'AI/ML Integration',
                            'Agile Development',
                            'Data-Driven Decisions',
                            'Cross-functional Leadership',
                            'Technical Architecture'
                        ].map((skill, idx) => (
                            <motion.span
                                key={idx}
                                className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 shadow-md border border-gray-200"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 * idx }}
                                whileHover={{ scale: 1.05, borderColor: '#8B5CF6' }}
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                        <motion.button
                            onClick={onGetStarted}
                            className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-bold rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Zap className="w-5 h-5" />
                            See Live Demo
                        </motion.button>
                        <motion.a
                            href="#gallery"
                            className="px-10 py-4 bg-white text-purple-700 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Code className="w-5 h-5" />
                            View Portfolio
                        </motion.a>
                    </div>

                    {/* Value Propositions */}
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                icon: TrendingUp,
                                title: 'Results-Driven',
                                desc: 'Delivered products that increased user engagement by 40% and revenue by $2M+',
                                gradient: 'from-green-500 to-emerald-500'
                            },
                            {
                                icon: Wand2,
                                title: 'AI Innovation',
                                desc: 'Built and shipped AI-powered features using Claude, GPT-4, and custom ML models',
                                gradient: 'from-purple-500 to-pink-500'
                            },
                            {
                                icon: Briefcase,
                                title: 'Full-Stack PM',
                                desc: 'Technical background enables seamless collaboration with engineering teams',
                                gradient: 'from-blue-500 to-cyan-500'
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                className="relative bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-200 overflow-hidden group hover:shadow-2xl transition-all"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + idx * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="font-bold text-lg mb-3 text-gray-900">{feature.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Social Proof / CTA */}
                    <motion.div
                        className="mt-16 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <p className="text-gray-700 font-medium mb-3">
                            <span className="text-purple-600 font-bold">Open to new opportunities</span> in Product Management, AI/ML, and Technical Leadership roles
                        </p>
                        <div className="flex justify-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                                <Sparkles className="w-4 h-4 text-purple-500" />
                                Remote or Hybrid
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <TrendingUp className="w-4 h-4 text-blue-500" />
                                Senior/Lead Level
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
