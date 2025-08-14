<script lang="ts">
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { Menu, Waves } from 'lucide-svelte';

  // --- CONFIGURATION ---
  const backgroundImages: string[] = [
    'https://images.unsplash.com/photo-1584735935639-525a4be4432b?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548690312-e3b511d48c07?q=80&w=1974&auto=format&fit=crop',
  ];
  const FINAL_TEXT = 'DEPASSE TOI • REVELE TOI';
  const videoSources = [
    "videos/videogym1.mp4",
    "videos/videogym2.mp4",
    "videos/videogym3.mp4"
  ];
  // **NOUVEAU :** Palette de couleurs pour les bandeaux
  const bannerColors = ['#f59e0b', '#ffffff', '#3b82f6']; // Jaune, Blanc, Bleu

  let h1Elements: (HTMLElement | null)[] = [];
  let videoPlayers: HTMLVideoElement[] = [];

  // --- LOGIQUE DE L'ANIMATION 3D CUBE FLIP ---
  const setupFlipAnimation = (element: HTMLElement) => {
    if (!element) return;
    element.innerHTML = '';

    FINAL_TEXT.split('').forEach((char) => {
      const charContainer = document.createElement('span');
      charContainer.className = 'char-container';
      
      const cube = document.createElement('span');
      cube.className = 'char-cube';

      const frontFace = document.createElement('span');
      frontFace.className = 'face front';
      frontFace.innerHTML = char === ' ' ? '&nbsp;' : char;

      const topFace = document.createElement('span');
      topFace.className = 'face top';
      topFace.innerHTML = char === ' ' ? '&nbsp;' : char;

      cube.appendChild(frontFace);
      cube.appendChild(topFace);
      charContainer.appendChild(cube);
      element.appendChild(charContainer);
    });
  };

  onMount(() => {
    // Initialiser l'animation des lettres
    h1Elements.forEach(el => {
      if(el) {
        setupFlipAnimation(el);
        const cubes = el.querySelectorAll('.char-cube');
        gsap.set(cubes, { rotationX: 0 });

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(cubes, {
          rotationX: -90,
          duration: 0.7,
          ease: 'power2.inOut',
          stagger: { each: 0.08, from: 'start' }
        })
        .to(cubes, { duration: 0.5 })
        .to(cubes, {
          rotationX: 0,
          duration: 0.7,
          ease: 'power2.inOut',
          stagger: { each: 0.08, from: 'start' }
        })
        .to(cubes, { duration: 2 });
      }
    });

    // --- NOUVELLE LOGIQUE D'ANIMATION AVEC CYCLE DE VIDÉOS ET DE COULEURS ---
    const playFullSequence = (videoIndex = 0, colorIndex = 0) => {
      const currentVideo = videoPlayers[videoIndex];
      const currentColor = bannerColors[colorIndex];
      const nextColor = bannerColors[(colorIndex + 1) % bannerColors.length];
      
      // On s'assure que la couleur de départ est la bonne
      gsap.set('.banner-bg', { backgroundColor: currentColor });

      const sequenceTl = gsap.timeline({
        onComplete: () => {
          gsap.set(currentVideo, { display: 'none' });
          const nextVideoIndex = (videoIndex + 1) % videoPlayers.length;
          const nextColorIndex = (colorIndex + 1) % bannerColors.length;
          gsap.set(videoPlayers[nextVideoIndex], { display: 'block' });
          playFullSequence(nextVideoIndex, nextColorIndex);
        }
      });

      sequenceTl
        .to({}, { duration: 4 }) // 1. Pause de 4s avec le texte
        // 2. Ouverture
        .to('.top-banner', { yPercent: -150, ease: 'power2.inOut', duration: 1 })
        .to('.bottom-banner', { yPercent: 150, ease: 'power2.inOut', duration: 1 }, "<")
        .to(currentVideo, { scaleY: 1, ease: 'power2.inOut', duration: 1 }, "<")
        .to('.banner-bg', { backgroundColor: nextColor, ease: 'power2.inOut', duration: 1 }, "<")
        // 3. Pause de 4s avec la vidéo
        .to({}, { duration: 4 })
        // 4. Fermeture
        .to('.top-banner', { yPercent: 0, ease: 'power2.inOut', duration: 1 })
        .to('.bottom-banner', { yPercent: 0, ease: 'power2.inOut', duration: 1 }, "<")
        .to(currentVideo, { scaleY: 0, ease: 'power2.inOut', duration: 1 }, "<")
        .to('.banner-bg', { backgroundColor: currentColor, ease: 'power2.inOut', duration: 1 }, "<");
    }

    // Préparation initiale et lancement du cycle
    gsap.set(videoPlayers, { scaleY: 0, display: 'none' });
    gsap.set(videoPlayers[0], { display: 'block' });
    playFullSequence(0, 0);
  });
</script>

<section class="relative h-screen w-full bg-black text-white overflow-hidden">
  
  <div class="absolute inset-0 z-0">
    {#each backgroundImages as src, i}
      <div class="absolute inset-0 h-full w-full bg-cover bg-center bg-no-repeat opacity-0 animate-image-fade" style="background-image: url({src}); animation-delay: {i * 5}s;"></div>
    {/each}
  </div>
  
  <div class="absolute inset-0 z-1 bg-black/60 animate-overlay-fade-in"></div>

  <div class="relative z-20 flex h-full flex-col items-center justify-center overflow-hidden">
    
    <div class="video-container absolute w-full max-w-7xl h-auto z-10">
      {#each videoSources as src, i}
        <video bind:this={videoPlayers[i]} class="w-full h-full object-cover" {src} autoplay loop muted playsinline></video>
      {/each}
    </div>

    <div class="top-banner absolute z-20 w-full">
      <div class="banner-bg w-full bg-amber-400 py-4 md:py-6 lg:py-8 transform -rotate-2 scale-110" style="transform-style: preserve-3d;">
        <div class="flex animate-marquee-scroll">
          {#each Array(2) as _}
            <!-- svelte-ignore a11y_missing_content -->
            <h1 bind:this={h1Elements[0]} class="flex items-center flex-shrink-0 text-black font-black text-5xl md:text-8xl lg:text-9xl uppercase mx-6 tracking-wider whitespace-nowrap"></h1>
          {/each}
        </div>
      </div>
    </div>

    <div class="bottom-banner absolute z-20 w-full">
       <div class="banner-bg w-full bg-amber-400 py-4 md:py-6 lg:py-8 transform -rotate-2 scale-110" style="transform-style: preserve-3d;">
        <div class="flex animate-marquee-scroll">
          {#each Array(2) as _}
            <!-- svelte-ignore a11y_missing_content -->
            <h1 bind:this={h1Elements[1]} class="flex items-center flex-shrink-0 text-black font-black text-5xl md:text-8xl lg:text-9xl uppercase mx-6 tracking-wider whitespace-nowrap"></h1>
          {/each}
        </div>
      </div>
    </div>

    <div class="absolute bottom-24 right-8 md:bottom-28 md:right-16 lg:right-32 h-32 w-32 md:h-40 md:w-40 z-30">
      <div class="relative h-full w-full animate-spin-slow">
        <svg viewBox="0 0 100 100" class="h-full w-full">
          <defs><path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"></path></defs>
          <text><textPath href="#circlePath" class="text-sm md:text-base font-semibold uppercase tracking-widest fill-amber-400">OUVERT 7J/7 • INSCRIPTION EN LIGNE •</textPath></text>
        </svg>
      </div>
      <div class="absolute inset-0 flex items-center justify-center"><div class="h-16 w-16 rounded-full bg-amber-400"></div></div>
    </div>
  </div>


</section>

<style>
  :global(h1, a) {
    font-family: 'Anton', sans-serif;
  }
  
  :global(.char-container) {
    display: inline-block;
    perspective: 500px;
  }

  :global(.char-cube) {
    display: inline-block;
    position: relative;
    width: 1ch; 
    height: 1em;
    transform-style: preserve-3d;
    transform: translateZ(0);
  }

  :global(.face) {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
  }

  :global(.front) {
    transform: translateY(0) translateZ(0.5em);
  }

  :global(.top) {
    transform: rotateX(-90deg) translateZ(0.5em);
  }

  @keyframes marquee-scroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .animate-marquee-scroll {
    animation: marquee-scroll 40s linear infinite;
  }
  
  @keyframes overlay-fade-in {
    from { background-color: rgba(0, 0, 0, 1); }
    to { background-color: rgba(0, 0, 0, 0.6); }
  }
  .animate-overlay-fade-in { animation: overlay-fade-in 2s ease-out 0.5s forwards; }

  @keyframes image-fade {
    0% { opacity: 0; } 20% { opacity: 1; } 100% { opacity: 1; }
  }
  .animate-image-fade { animation: image-fade 15s ease-in-out infinite; }

  @keyframes spin-slow {
    from { transform: rotate(0deg); } to { transform: rotate(360deg); }
  }
  .animate-spin-slow { animation: spin-slow 20s linear infinite; }
</style>
