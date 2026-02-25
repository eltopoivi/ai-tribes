import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { markdownContent } from './content';
import { BookOpen, Share2, Twitter, Linkedin, ChevronUp } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fdfdfc]/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-900 font-sans font-semibold tracking-tight">
            <BookOpen className="w-5 h-5" />
            <span>AI Tribes</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-900 transition-colors" aria-label="Share on Twitter">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="text-gray-500 hover:text-gray-900 transition-colors" aria-label="Share on LinkedIn">
              <Linkedin className="w-4 h-4" />
            </button>
            <button className="flex items-center space-x-1 text-sm font-sans font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-12 px-6 sm:px-8 md:px-12">
        <article className="max-w-3xl mx-auto">
          {/* Metadata / Abstract area */}
          <div className="mb-16 pb-8 border-b border-gray-200">
            <div className="flex items-center space-x-2 text-sm font-sans text-gray-500 mb-4 uppercase tracking-wider font-medium">
              <span>Research Paper</span>
              <span>•</span>
              <span>February 2026</span>
            </div>
            <p className="font-serif text-xl leading-relaxed text-gray-600 italic">
              An analysis of the fundamental papers shaping the trajectory of Artificial Intelligence from 2025 to 2028, exploring the economic, social, and strategic implications of the transition towards autonomous agent ecosystems.
            </p>
          </div>

          {/* Markdown Content */}
          <div className="markdown-body">
            <Markdown remarkPlugins={[remarkGfm]}>
              {markdownContent}
            </Markdown>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-sans text-sm text-gray-500 mb-4">
            © 2026 AI Tribes. Based on "El Gran Síntesis: Supervivencia y Dominio en la Era de la Inteligencia Artificial (2025-2028)".
          </p>
          <p className="font-sans text-xs text-gray-400">
            This document is a translation and synthesis of key strategic insights for the upcoming AI transition.
          </p>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={"fixed bottom-8 right-8 p-3 bg-gray-900 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 " + (showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none")}
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
}
