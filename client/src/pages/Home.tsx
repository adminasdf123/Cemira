import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "@/components/Sparkles";
import { FloatingHearts } from "@/components/FloatingHearts";
import { useSubmitProposal, useProposalStatus } from "@/hooks/use-proposal";
import { Heart, Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio("https://cdn.pixabay.com/audio/2022/02/07/audio_6583907409.mp3"); // A romantic piano track
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio autoplay prevented", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div ref={containerRef} className="relative bg-[#faf7f7] overflow-hidden min-h-screen">
      {/* Background Decor */}
      <FloatingHearts />
      <Sparkles />
      
      {/* Music Control */}
      <motion.button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-pink-100 text-primary hover:scale-105 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      </motion.button>

      {/* Sections */}
      <HeroSection scrollYProgress={scrollYProgress} />
      <StorySection />
      <ProposalSection />
      
      {/* Footer */}
      <footer className="py-12 text-center text-primary/60 font-serif text-sm relative z-10">
        <p>Made with infinite love by Jeevaa</p>
      </footer>
    </div>
  );
}

function HeroSection({ scrollYProgress }: { scrollYProgress: any }) {
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section className="h-screen relative flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Unsplash Background - Rose/Flower aesthetic */}
      {/* romantic pink roses background */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.08]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1496337589254-7e19d01cec44?q=80&w=2070&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <motion.div 
        className="relative z-10 space-y-8 max-w-4xl mx-auto"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="font-display text-lg md:text-xl tracking-[0.3em] uppercase text-accent font-semibold mb-4 block">
            A Special Day for a Special Soul
          </span>
        </motion.div>

        <motion.h1
          className="font-script text-7xl md:text-9xl text-primary drop-shadow-sm leading-tight"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          Happy 20th Birthday <br/> 
          <span className="text-gradient-gold">Cemira</span>
        </motion.h1>

        <motion.p
          className="font-sans text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Welcome to your twenties, beautiful. Today isn't just about celebrating your birth, but celebrating the incredible person you've become.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, delay: 2, repeat: Infinity }}
          className="pt-12"
        >
          <p className="text-sm font-medium tracking-widest text-primary/50 uppercase mb-2">Scroll to continue</p>
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary/50 to-transparent mx-auto"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const sentences = [
    "From the moment we met,",
    "I knew there was something different about you.",
    "Your smile lights up my darkest days.",
    "Your laugh is my favorite melody.",
    "And somewhere along the way...",
    "I realized I've always liked you...",
    "More than just a friend."
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center py-24 px-4 relative z-10">
      <div className="max-w-3xl mx-auto space-y-16">
        {sentences.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.5, ease: "easeOut" }}
            className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}
          >
            <div className="glass-card p-8 md:p-10 rounded-2xl max-w-lg hover:scale-[1.02] transition-transform duration-500">
              <p className="font-serif text-2xl md:text-3xl text-primary leading-relaxed">
                {text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProposalSection() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const { mutate, isPending } = useSubmitProposal();
  const { data: previousResponse } = useProposalStatus();
  
  // Confetti explosion function
  const triggerExplosion = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleYes = () => {
    setYesPressed(true);
    triggerExplosion();
    mutate({ answer: "YES", message: "I said YES! ❤️" });
  };

  const handleNo = () => {
    setNoCount(prev => prev + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  const hasAnswered = yesPressed || (previousResponse && previousResponse.length > 0);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10 pb-32">
      <motion.div 
        className="w-full max-w-2xl mx-auto text-center space-y-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {!hasAnswered ? (
          <>
             <div className="relative inline-block">
               <motion.div
                 animate={{ scale: [1, 1.1, 1] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               >
                 <Heart className="w-24 h-24 text-primary fill-primary/20 mx-auto" strokeWidth={1} />
               </motion.div>
             </div>
             
             <h2 className="font-serif text-4xl md:text-6xl text-primary font-bold leading-tight">
               Cemira,<br/> Will you be mine?
             </h2>
             
             <p className="font-sans text-xl text-muted-foreground">
               Make me the happiest man alive.
             </p>

             <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 min-h-[200px]">
               <motion.button
                 className="px-12 py-6 rounded-full bg-primary text-primary-foreground font-serif text-2xl shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 z-20"
                 style={{ fontSize: `${Math.min(24 + noCount * 4, 60)}px` }}
                 whileHover={{ scale: 1.1 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={handleYes}
                 disabled={isPending}
               >
                 {isPending ? "Sending love..." : "Yes, I will! ❤️"}
               </motion.button>

               <motion.button
                 className="px-8 py-4 rounded-full bg-muted text-muted-foreground font-medium text-lg hover:bg-muted/80 transition-colors z-10"
                 onClick={handleNo}
                 whileHover={{ x: (Math.random() - 0.5) * 50, y: (Math.random() - 0.5) * 50 }}
               >
                 {getNoButtonText()}
               </motion.button>
             </div>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8 glass-card p-12 rounded-3xl border-2 border-primary/10"
          >
            <div className="w-full flex justify-center mb-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0] 
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {/* romantic couple illustration */}
                <img 
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop" 
                  alt="Us" 
                  className="w-64 h-64 object-cover rounded-full shadow-2xl border-4 border-white"
                />
              </motion.div>
            </div>
            
            <h2 className="font-display text-4xl md:text-6xl text-primary">
              Thank You, My Love!
            </h2>
            <p className="font-script text-4xl text-accent">
              You've made this the best day of my life.
            </p>
            <p className="font-sans text-lg text-muted-foreground max-w-lg mx-auto">
              I promise to cherish you, respect you, and love you more with each passing day. Happy Birthday, Cemira.
            </p>
            
            <div className="pt-8">
              <p className="font-serif italic text-primary/60">- Yours, Jeevaa</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
