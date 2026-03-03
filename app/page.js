'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import FeaturedWorks from '@/components/FeaturedWorks';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';

const StarBackground = dynamic(() => import('@/components/StarBackground'), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen bg-void overflow-x-hidden">
      <CustomCursor />
      <StarBackground />
      <div className="noise-overlay" />
      
      {/* Nebula blobs */}
      <div className="nebula-blob w-[600px] h-[600px] bg-violet-mid/20 top-0 left-[-200px] fixed" style={{zIndex:0}} />
      <div className="nebula-blob w-[400px] h-[400px] bg-cosmic-blue/30 top-[30%] right-[-100px] fixed" style={{zIndex:0}} />
      <div className="nebula-blob w-[500px] h-[500px] bg-violet-deep/25 bottom-0 left-[30%] fixed" style={{zIndex:0}} />
      
      <div className="relative z-10">
        <Navbar />
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section>
        <section id="works"><FeaturedWorks /></section>
        <section id="contact"><Contact /></section>
        <Footer />
      </div>
    </main>
  );
}
