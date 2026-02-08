"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, MapPin, Calendar, Clock, Sparkles, Music, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- COMPONENTE: DETALLES DE LA CITA ---
const InvitationDetails = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="mt-4 p-4 bg-gradient-to-br from-white to-pink-50 rounded-2xl border-2 border-pink-100 shadow-inner text-center"
  >
    <h3 className="text-xl font-serif text-pink-600 mb-3 font-bold italic">Nuestra Cita</h3>
    <div className="space-y-2 text-sm text-gray-700 font-medium">
      <div className="flex items-center justify-center gap-2">
        <MapPin className="text-pink-400" size={16} />
        <span>Es una sorpresa especial</span>
      </div>
      <div className="flex items-center justify-center gap-2">
        <Calendar className="text-pink-400" size={16} />
        <span>13 de Febrero, 2026</span>
      </div>
      <div className="flex items-center justify-center gap-2">
        <Clock className="text-pink-400" size={16} />
        <span>07:00 PM</span>
      </div>
    </div>
  </motion.div>
);

export default function ValentinePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNoClick = () => {
    setNoCount(prev => prev + 1);
    setYesScale(prev => prev + 0.15);
  };

  const handleYesClick = () => {
    setAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });
  };

  const phrases = ["No", "¿Segura? 😳", "¿Muy segura? 🥺", "Piénsalo... 💔", "¡Última oportunidad! 😭"];

  return (
    <main className="h-dvh w-full bg-[#fff5f5] flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      
      <audio ref={audioRef} src="music.mp3" loop />

      {/* Botón de Música */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={toggleMusic}
            className="absolute top-6 right-6 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-pink-100 text-pink-500"
          >
            {isPlaying ? (
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Music size={20} />
              </motion.div>
            ) : (
              <VolumeX size={20} />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0, filter: "blur(10px)" }}
            onClick={handleOpenEnvelope}
            className="relative cursor-pointer group"
          >
            <div className="w-64 h-40 bg-pink-500 rounded-b-xl shadow-2xl relative flex items-center justify-center">
              <div className="absolute top-0 left-0 w-0 h-0 border-l-128 border-l-transparent border-r-128 border-r-transparent border-t-80 border-t-pink-600 transition-transform origin-top group-hover:rotate-x-180" />
              <Mail className="text-white z-10 animate-bounce" size={40} />
              <div className="absolute -bottom-10 w-full text-center text-pink-400 font-serif italic text-sm font-medium">
                Haz clic para abrir
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="card"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-sm z-20"
          >
            <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl border-2 border-pink-100 relative max-h-[85dvh] overflow-y-auto no-scrollbar">
              
              <div className="text-center">
                <Heart className="mx-auto text-red-500 fill-red-500 mb-2" size={32} />
                
                {/* TÍTULO DINÁMICO */}
                <motion.h1 
                  key={accepted ? "accepted-title" : "initial-title"}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-serif font-bold text-gray-800 mb-2 leading-tight"
                >
                  {accepted ? "¡Sabía que dirías que sí! 🥰" : "¡Hola, mi vida!"}
                </motion.h1>
                
                <div className="w-full h-36 bg-pink-50 rounded-xl mb-6 overflow-hidden border border-pink-50">
                  <img 
                    src="photo.jpg" 
                    alt="Nuestro momento" 
                    className="object-cover w-full h-full opacity-90"
                  />
                </div>

                {!accepted ? (
                  <div className="flex flex-col items-center">
                    <h2 className="text-xl font-bold text-pink-600 mb-8 px-2 leading-tight">
                      ¿Me harías el honor de ser mi San Valentín?
                    </h2>
                    
                    <div className="flex flex-col items-center gap-6 w-full">
                      <motion.button
                        style={{ scale: yesScale }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleYesClick}
                        className="bg-pink-500 text-white px-10 py-3 rounded-full font-bold shadow-[0_10px_20px_rgba(236,72,153,0.3)] flex items-center gap-2 transition-colors active:bg-pink-600"
                      >
                        <Heart size={18} fill="white" /> ¡SÍ, QUIERO!
                      </motion.button>

                      {noCount < phrases.length && (
                        <button
                          onClick={handleNoClick}
                          className="text-gray-400 text-xs font-medium underline underline-offset-4 decoration-pink-200"
                        >
                          {phrases[noCount]}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <InvitationDetails />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}