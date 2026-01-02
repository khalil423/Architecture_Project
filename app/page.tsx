'use client';
import Animation from '@/components/Animation';
import AnimationFade from '@/components/AnimationFade';
import AnimationBottomToTop from '@/components/AnimationBottomToTop';
import React, { useState, useRef, useEffect } from 'react';

export default function DarnaVisionLanding() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  const handleMouseDown = () => setIsDragging(true);

  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchend', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);

      return () => {
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('touchend', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
      };
    }
  }, [isDragging, sliderPosition]);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}

      <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black/50 to-transparent">
        <AnimationFade>
          <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
            <div className="text-white text-sm tracking-[0.3em] font-light">DARNA VISION</div>
            <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              <a href="#home" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">Home</a>
              <a href="#about" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">About</a>
              <a href="#what-we-do" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">What We Do</a>
              <a href="#process" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">Process</a>
              <a href="#portfolio" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">Portfolio</a>
              <a href="#contacts" className="text-white/90 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors">Contacts</a>
            </div>
            <div className="hidden md:block"></div> {/* Spacer for balance */}
            {/* Get Your Design Button */}
            <button className="fixed right-8 z-50 bg-white text-gray-900 px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all">
              Get Your Design
            </button>
          </div>
        </AnimationFade>
      </nav>



      {/* Hero Section */}
      <div className="absolute inset-0">
        {/* Background Images */}
        <img src="/Hero-Section.jpg" alt="Design" className="w-full h-full object-cover" />
      </div>
      <Animation>
        <div className="relative min-h-screen flex items-center">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/30 to-black/5" />
          {/* Hero Content */}
          <div className="relative px-30">
            <div className="text-white/90 text-base tracking-[0.25em] font-light mb-6">
              Whatever you feel
            </div>

            <h1 className="text-white text-6xl md:text-10xl lg:text-8xl font-light tracking-[0.15em] leading-tight ml-0 md:ml-30">
              WE DESIGN
              <div className="ml-0 md:ml-25">THE FEELING</div>
              <div className="ml-0 md:ml-150">OF YOU</div>
            </h1>
          </div>

          {/* CTA Button */}
          <button className="absolute bottom-12 right-12 z-20 bg-white text-gray-900 px-10 py-4 text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all">
            Get My Feeling
          </button>

        </div>
      </Animation>

      {/* About Section */}
      <div className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <AnimationBottomToTop>
                <h2 className="text-5xl lg:text-6xl font-light mb-8 text-gray-900">
                  AT DARNA VISION,
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  We believe interior design is more than just aesthetics — it's about creating spaces that inspire, function beautifully, and reflect the people who live or work in them.
                </p>
              </AnimationBottomToTop>
            </div>

            {/* Stats Grid */}
            <Animation>

              <div className="grid grid-cols-2 gap-6">
                {/* Stat 1 */}
                <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-6xl font-light text-gray-900 mb-4">4</div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    years (we're) imagining spaces—and rewriting the rules of interior design.
                  </p>
                </div>

                {/* Stat 2 */}
                <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-6xl font-light text-gray-900 mb-4">20</div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Designers who know their craft inside and out
                  </p>
                </div>

                {/* Stat 3 */}
                <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-6xl font-light text-gray-900 mb-4">62</div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    impriminted projects and countless satisfied clients who trust our work.
                  </p>
                </div>

                {/* Stat 4 - Dark */}
                <div className="bg-amber-900 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm text-white/90 leading-relaxed mb-4">
                    Design isn't just what you see — it's how a space lives with you.
                  </p>
                  <a href="#" className="inline-block text-sm text-amber-200 border-b border-amber-200 hover:text-white hover:border-white transition-colors">
                    Learn more
                  </a>
                </div>
              </div>
            </Animation>
          </div>
        </div>
      </div>

      {/* Showcase Section */}
      <div className="bg-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Animation>
            {/* LEFT: Before/After Slider */}
            <div className="relative">
              <div
                ref={containerRef}
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl cursor-ew-resize select-none"
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
              >
                {/* After Image */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop"
                    alt="AFTER"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 right-6 bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    AFTER
                  </div>
                </div>

                {/* Before Image */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop"
                    alt="BEFORE"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                    BEFORE
                  </div>
                </div>

                {/* Slider Handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12l-4-4m0 0l4-4m-4 4h16m0 0l-4-4m4 4l-4 4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            </Animation>
            {/* RIGHT: Text Content */}
            <div className="max-w-md">
              <AnimationFade>
              <h3 className="text-4xl font-light mb-6 text-gray-900">
                Crafted with intention
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every project begins with understanding your story. We design spaces that feel authentic, functional, and uniquely yours.
              </p>
              </AnimationFade>
            </div>
          </div>
        </div>
      </div>
      {/* Process Section */}
      <div className="bg-amber-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl lg:text-5xl font-light text-center mb-20 text-gray-900">
            Our creative <span className="text-amber-700">process.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative bg-white rounded-lg p-10 shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute -top-4 left-10 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center font-light text-xl">
                1
              </div>
              <div className="flex justify-center mb-8 mt-6">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-light text-center mb-4 text-gray-900">Consultation</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                We start by listening to your vision, understanding your lifestyle, and exploring your aesthetic preferences.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-white rounded-lg p-10 shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute -top-4 left-10 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center font-light text-xl">
                2
              </div>
              <div className="flex justify-center mb-8 mt-6">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-light text-center mb-4 text-gray-900">Design & Concept</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Our designers craft detailed concepts, mood boards, and 3D visualizations tailored to your space.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-white rounded-lg p-10 shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute -top-4 left-10 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center font-light text-xl">
                3
              </div>
              <div className="flex justify-center mb-8 mt-6">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-light text-center mb-4 text-gray-900">Execution</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                We bring your vision to life, managing every detail from sourcing to installation with precision.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-amber-900 py-20">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-light text-white mb-8">
            Ready to transform your space?
          </h2>
          <p className="text-amber-100 text-lg mb-10 leading-relaxed">
            Let's create something beautiful together. Get in touch to start your design journey.
          </p>
          <button className="bg-white text-gray-900 px-12 py-4 text-sm tracking-[0.15em] uppercase font-medium rounded-full hover:bg-amber-50 transition-colors">
            Start Your Project
          </button>
        </div>
      </div>
    </div>
  );
}