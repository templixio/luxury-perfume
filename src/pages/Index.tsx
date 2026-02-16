import { useState } from 'react';
import HeroScene from '@/components/HeroScene';
import HeroContent from '@/components/HeroContent';
import FragrancePanel from '@/components/FragrancePanel';
import VariantSlider from '@/components/VariantSlider';

const VARIANTS = ['Gold', 'Black', 'Rose Gold', 'Emerald', 'Crystal'];

const Index = () => {
  const [activeVariant, setActiveVariant] = useState('Gold');

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: 'var(--gradient-dark)' }}>
      {/* 3D Scene */}
      <HeroScene variant={activeVariant} />

      {/* Content overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-between px-4 md:px-8">
        {/* Left: Text content */}
        <HeroContent />

        {/* Right: Glass panel - hidden on small screens */}
        <div className="hidden lg:flex items-center pr-8 xl:pr-16">
          <FragrancePanel variant={activeVariant} />
        </div>
      </div>

      {/* Variant slider */}
      <VariantSlider
        variants={VARIANTS}
        activeVariant={activeVariant}
        onSelect={setActiveVariant}
      />

      {/* Top nav hint */}
      <div className="absolute top-6 left-8 z-20">
        <p className="font-display text-lg tracking-[0.3em] text-gold-gradient">MAISON ROYALE</p>
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, hsla(0,0%,0%,0.6) 100%)',
        }}
      />
    </div>
  );
};

export default Index;
