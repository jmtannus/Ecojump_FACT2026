import React, { useState, useEffect, useRef } from 'react';
import { Leaf, AlertTriangle, Play, RotateCcw, Award, ChevronLeft, ChevronRight, ChevronUp, Skull } from 'lucide-react';

// Banco de dados expandido de fases
const gameQuestions = [
  {
    theme: "Fábricas",
    problem: "Uma velha fábrica poluente quer expandir. Uma nova indústria sustentável (solar/água) pede espaço.",
    good: { text: "Apoiar a indústria sustentável com energia solar.", consequence: "A nova indústria cria empregos verdes e o ar agradece!" },
    bad: { text: "Apoiar a fábrica poluente que já é conhecida.", consequence: "A poluição do ar aumentou e o rio ficou sujo! O povo está tossindo." }
  },
  {
    theme: "Compras",
    problem: "Sexta-Feira Maluca! A TV incentiva a comprar celular novo e jogar o de 1 ano de uso no lixo.",
    good: { text: "Criar campanha 'Conserte, não Descarte'.", consequence: "Menos lixo eletrônico e economia para todos!" },
    bad: { text: "Deixar o consumismo rolar solto.", consequence: "O consumismo gerou montanhas de lixo eletrônico tóxico na cidade." }
  },
  {
    theme: "Data Centers",
    problem: "Um Data Center quer vir para a cidade. Traz internet rápida, mas gasta muita água e energia.",
    good: { text: "Exigir uso de Energia Verde e reúso de água.", consequence: "Internet rápida sem secar os rios da cidade!" },
    bad: { text: "Aceitar o projeto sem regras ambientais.", consequence: "Sugou a água da cidade e a luz ficou muito mais cara." }
  },
  {
    theme: "Transporte",
    problem: "O trânsito está um caos. Há verba para melhorar a mobilidade urbana da cidade.",
    good: { text: "Investir em uma frota de ônibus elétricos.", consequence: "Ar mais limpo e transporte público eficiente para todos!" },
    bad: { text: "Construir mais avenidas para carros particulares.", consequence: "Mais carros trouxeram mais engarrafamentos e fumaça." }
  },
  {
    theme: "Energia",
    problem: "A cidade precisa de mais energia elétrica para abastecer as novas casas.",
    good: { text: "Incentivar a instalação de painéis solares.", consequence: "A cidade agora gera energia limpa direto do sol." },
    bad: { text: "Reativar uma velha usina movida a carvão.", consequence: "Uma nuvem cinza cobriu a cidade. A saúde da população piorou." }
  },
  {
    theme: "Resíduos",
    problem: "O aterro sanitário da cidade está quase cheio. O que fazer com o lixo?",
    good: { text: "Criar um centro de reciclagem e compostagem.", consequence: "O lixo virou adubo e novos materiais. Aterro salvo!" },
    bad: { text: "Criar um lixão a céu aberto em terreno vazio.", consequence: "O chorume contaminou o solo e o mau cheiro afastou turistas." }
  },
  {
    theme: "Água",
    problem: "Uma indústria têxtil precisa descartar a água usada no tingimento de roupas.",
    good: { text: "Obrigar a instalação de um sistema de filtragem.", consequence: "A água volta limpa para o rio, protegendo os peixes." },
    bad: { text: "Permitir o descarte direto no rio da cidade.", consequence: "O rio ficou roxo e tóxico. A fauna local foi destruída." }
  },
  {
    theme: "Urbanismo",
    problem: "Uma construtora quer derrubar um parque central para fazer um grande shopping.",
    good: { text: "Proteger o parque e sugerir outra área.", consequence: "O parque continua sendo o pulmão verde de Tecnoville!" },
    bad: { text: "Aprovar a derrubada de todas as árvores.", consequence: "O calor na cidade aumentou absurdamente sem as árvores do parque." }
  }
];

export default function App() {
  const [gameState, setGameState] = useState('start'); 
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [currentLevelData, setCurrentLevelData] = useState(null);
  const [deathInfo, setDeathInfo] = useState({ reason: '', message: '' });

  const startGame = () => {
    setScore(0);
    generateNextLevel();
    setGameState('playing');
  };

  const generateNextLevel = () => {
    const randomQuestion = gameQuestions[Math.floor(Math.random() * gameQuestions.length)];
    const isGoodDoorA = Math.random() > 0.5;
    const options = isGoodDoorA 
      ? [ { ...randomQuestion.good, isCorrect: true }, { ...randomQuestion.bad, isCorrect: false } ]
      : [ { ...randomQuestion.bad, isCorrect: false }, { ...randomQuestion.good, isCorrect: true } ];

    setCurrentLevelData({
      theme: randomQuestion.theme,
      problem: randomQuestion.problem,
      options: options
    });
  };

  const handleChoice = (option) => {
    if (option.isCorrect) {
      setScore(prev => prev + 1);
      generateNextLevel();
    } else {
      gameOver('wrong', option.consequence);
    }
  };

  const handleDie = () => {
    gameOver('fall', "Você escorregou nas plataformas e a prefeitura ficou sem um líder!");
  };

  const gameOver = (reason, message) => {
    if (score > bestScore) setBestScore(score);
    setDeathInfo({ reason, message });
    setGameState('gameover');
  };

  const renderStartScreen = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 md:p-8 space-y-6 animate-fade-in bg-gradient-to-br from-green-100 via-blue-50 to-green-50">
      
      {/* Ícone animado pulando */}
      <div className="bg-green-500 p-6 rounded-full shadow-xl animate-bounce mb-2 border-4 border-white">
        <Leaf className="w-20 h-20 text-white" />
      </div>
      
      {/* Novo Título Gigante */}
      <div className="flex flex-col items-center">
        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 tracking-tighter drop-shadow-sm">
          Eco Jump
        </h1>
        <h2 className="text-xl md:text-2xl font-bold text-gray-700 uppercase tracking-widest mt-2 bg-white/50 px-4 py-1 rounded-full border border-gray-200">
          O Desafio Sustentável
        </h2>
      </div>
      
      <p className="text-lg text-gray-600 max-w-lg font-medium bg-white/60 p-4 rounded-xl shadow-sm">
        O mapa não tem fim! Pule nas plataformas e alcance as portas no céu para tomar as melhores decisões para a nossa cidade.
      </p>
      
      <div className="bg-white p-6 rounded-2xl shadow-lg border-l-8 border-blue-500 max-w-md text-left w-full transform transition hover:scale-105">
        <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-3 text-lg border-b pb-2">Tipos de Plataformas:</h3>
        <div className="space-y-3 text-sm font-bold text-gray-600">
          <div className="flex items-center gap-3"><div className="w-8 h-4 bg-green-500 rounded shadow-inner"></div> Seguras.</div>
          <div className="flex items-center gap-3"><div className="w-8 h-4 bg-blue-300 rounded shadow-inner"></div> <span className="text-blue-500">Gelo:</span> Escorrega e reduz o pulo!</div>
          <div className="flex items-center gap-3"><div className="w-8 h-4 bg-orange-800 rounded opacity-80 border-t border-dashed border-black shadow-inner"></div> <span className="text-orange-700">Frágeis:</span> Quebram ao pisar.</div>
          <div className="flex items-center gap-3"><div className="w-8 h-4 bg-pink-500 rounded shadow-inner"></div> <span className="text-pink-500">Mola:</span> Te lança bem alto!</div>
          <div className="flex items-center gap-3"><div className="w-8 h-4 bg-gray-400 rounded shadow-inner"></div> <span className="text-gray-500">Móvel:</span> Anda para os lados.</div>
        </div>
      </div>

      <button onClick={startGame} className="mt-6 flex items-center gap-3 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-10 py-5 rounded-full text-2xl font-black transition-all hover:scale-110 shadow-xl border-b-4 border-green-700 active:border-b-0 active:translate-y-1">
        <Play className="w-8 h-8 fill-current" /> JOGAR AGORA!
      </button>
    </div>
  );

  const renderGameOverScreen = () => (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fade-in bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="p-8 rounded-full mb-6 shadow-xl bg-red-500/20">
        {deathInfo.reason === 'fall' ? <Skull className="w-24 h-24 text-red-400" /> : <AlertTriangle className="w-24 h-24 text-orange-400" />}
      </div>
      <h1 className="text-5xl font-black mb-2 text-red-400">FIM DO MANDATO</h1>
      <div className="bg-gray-800 p-8 rounded-3xl shadow-2xl mb-8 max-w-xl w-full border border-gray-700">
        <p className="text-xl font-medium italic mb-6 text-gray-300">"{deathInfo.message}"</p>
        <div className="flex justify-center gap-8 border-t border-gray-700 pt-6">
          <div><span className="text-gray-500 uppercase tracking-widest font-bold text-xs block mb-1">Acertos</span><div className="text-5xl font-black text-white">{score}</div></div>
          <div><span className="text-gray-500 uppercase tracking-widest font-bold text-xs block mb-1">Melhor</span><div className="text-5xl font-black text-green-400">{Math.max(score, bestScore)}</div></div>
        </div>
      </div>
      <button onClick={startGame} className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-xl font-bold transition-transform hover:scale-105 shadow-xl">
        <RotateCcw className="w-6 h-6" /> Tentar Novamente
      </button>
    </div>
  );

  return (
    <div className="h-screen w-full bg-gray-900 font-sans overflow-hidden select-none">
      {gameState === 'start' && renderStartScreen()}
      {gameState === 'playing' && currentLevelData && (
        <PlatformerGame levelData={currentLevelData} score={score} onChoice={handleChoice} onDie={handleDie} />
      )}
      {gameState === 'gameover' && renderGameOverScreen()}
    </div>
  );
}

// ---------------------------------------------------------
// MOTOR DO JOGO DE PLATAFORMA INFINITO (CANVAS)
// ---------------------------------------------------------

function PlatformerGame({ levelData, score, onChoice, onDie }) {
  const canvasRef = useRef(null);
  const keys = useRef({ left: false, right: false, up: false });
  
  // Referências para evitar que o hook useEffect reinicie desnecessariamente
  const levelDataRef = useRef(levelData);
  const scoreRef = useRef(score);
  const onChoiceRef = useRef(onChoice);
  const onDieRef = useRef(onDie);
  
  useEffect(() => { levelDataRef.current = levelData; }, [levelData]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { onChoiceRef.current = onChoice; }, [onChoice]);
  useEffect(() => { onDieRef.current = onDie; }, [onDie]);

  const GAME_WIDTH = 800;
  const GAME_HEIGHT = 600;
  const DISTANCE_BETWEEN_QUESTIONS = 1800; 
  
  const state = useRef({
    cameraY: 0,
    player: {
      x: GAME_WIDTH / 2, y: 400, w: 40, h: 40,
      vx: 0, vy: 0,
      speed: 4.5, jumpPower: -12, 
      gravity: 0.25,              
      isOnIce: false,
      boostTimer: 0 // Novo estado para o Super Pulo
    },
    platforms: [],
    doors: [],
    highestPlatformY: 550, 
    nextQuestionY: -800   
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.current.right = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === ' ') keys.current.up = true;
    };
    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') keys.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') keys.current.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === ' ') keys.current.up = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // O loop principal agora roda apenas 1 vez (não reinicia a cada escolha)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let isGameOver = false;

    // Inicialização do mundo (garantindo que o chão tenha VIDA)
    state.current.platforms = [
      { x: -100, y: 550, w: GAME_WIDTH + 200, h: 50, type: 'normal', life: 1.0, breaking: false }
    ];
    state.current.highestPlatformY = 550;

    const generateWorld = () => {
      const s = state.current;
      const currentScore = scoreRef.current;
      
      while (s.highestPlatformY > s.cameraY - GAME_HEIGHT - 600) {
        if (s.highestPlatformY <= s.nextQuestionY + 200 && s.highestPlatformY > s.nextQuestionY) {
          // Cria bases sólidas para as portas (garantindo que tenham vida também)
          s.platforms.push({ x: 150, y: s.nextQuestionY + 100, w: 120, h: 20, type: 'normal', life: 1.0, breaking: false });
          s.platforms.push({ x: GAME_WIDTH - 270, y: s.nextQuestionY + 100, w: 120, h: 20, type: 'normal', life: 1.0, breaking: false });
          
          s.doors = [
            { x: 180, y: s.nextQuestionY, w: 60, h: 100, optionIndex: 0, color: "#3b82f6", label: "A", used: false },
            { x: GAME_WIDTH - 240, y: s.nextQuestionY, w: 60, h: 100, optionIndex: 1, color: "#8b5cf6", label: "B", used: false }
          ];

          s.highestPlatformY = s.nextQuestionY - 100; 
          s.nextQuestionY -= DISTANCE_BETWEEN_QUESTIONS; 
        } else {
          // Geração Aleatória
          const gapY = 60 + Math.random() * 60; // Pulos mais próximos verticalmente
          s.highestPlatformY -= gapY;

          let w = 80 + Math.random() * 50;
          if (currentScore > 3) w *= 0.85;
          if (currentScore > 7) w *= 0.7;

          // Pulos mais próximos horizontalmente (baseado na última plataforma gerada)
          const lastPlat = s.platforms[s.platforms.length - 1];
          const maxDistX = 280; // Distância máxima possível para o lado
          let minX = Math.max(20, lastPlat.x - maxDistX);
          let maxX = Math.min(GAME_WIDTH - w - 20, lastPlat.x + maxDistX);

          let newX = minX + Math.random() * (maxX - minX);

          let type = 'normal';
          let extraProps = {};
          const rand = Math.random();
          if (currentScore >= 1) {
             if (rand < 0.10) type = 'fragile';
             else if (rand < 0.20) type = 'ice';
             else if (rand < 0.30) type = 'bounce'; // Mola
             else if (currentScore >= 3 && rand < 0.45) {
                 type = 'moving'; // Móvel
                 extraProps = { dir: Math.random() > 0.5 ? 1 : -1, moveSpeed: 1 + Math.random() };
             }
          }
          // Maior variação nas dificuldades mais altas
          if (currentScore >= 5 && type === 'normal' && Math.random() > 0.5) {
             const hRand = Math.random();
             if (hRand < 0.25) type = 'ice';
             else if (hRand < 0.50) type = 'fragile';
             else if (hRand < 0.75) type = 'bounce';
             else {
                 type = 'moving';
                 extraProps = { dir: Math.random() > 0.5 ? 1 : -1, moveSpeed: 1.5 + Math.random() };
             }
          }

          s.platforms.push({ x: newX, y: s.highestPlatformY, w, h: 15, type, life: 1.0, breaking: false, ...extraProps });
        }
      }
      
      s.platforms = s.platforms.filter(p => p.y < s.cameraY + GAME_HEIGHT + 200);
    };

    const updatePhysics = () => {
      const s = state.current;
      const p = s.player;

      if (keys.current.left) {
        p.vx = p.isOnIce ? Math.max(p.vx - 0.15, -p.speed * 1.5) : -p.speed;
      } else if (keys.current.right) {
        p.vx = p.isOnIce ? Math.min(p.vx + 0.15, p.speed * 1.5) : p.speed;
      } else {
        p.vx = p.isOnIce ? p.vx * 0.98 : 0; 
      }

      p.x += p.vx;

      if (p.x + p.w < 0) p.x = GAME_WIDTH;
      if (p.x > GAME_WIDTH) p.x = -p.w;

      // Move as plataformas móveis antes de testar a colisão
      for (let plat of s.platforms) {
        if (plat.type === 'moving') {
          plat.x += plat.dir * plat.moveSpeed;
          // Bate na parede e volta
          if (plat.x < 0) { plat.x = 0; plat.dir = 1; }
          if (plat.x + plat.w > GAME_WIDTH) { plat.x = GAME_WIDTH - plat.w; plat.dir = -1; }
        }
      }

      let groundedThisFrame = false;
      p.isOnIce = false;

      for (let plat of s.platforms) {
        if (p.vy >= 0 && p.x + p.w > plat.x && p.x < plat.x + plat.w) {
          if (p.y + p.h >= plat.y && p.y + p.h - p.vy <= plat.y + 20) {
            
            // Garantindo que a colisão funcione caso a vida seja ignorada ou maior que 0
            if (plat.life === undefined || plat.life > 0) {
              
              // Se for mola, lança o jogador automaticamente
              if (plat.type === 'bounce') {
                p.y = plat.y - p.h;
                p.vy = p.jumpPower * 1.5; 
              } else {
                p.y = plat.y - p.h;
                p.vy = 0;
                groundedThisFrame = true;
                
                if (plat.type === 'ice') p.isOnIce = true;
                if (plat.type === 'fragile') plat.breaking = true;
                if (plat.type === 'moving') p.x += plat.dir * plat.moveSpeed; // Anda junto com a plataforma
              }
            }
          }
        }

        if (plat.breaking && plat.life !== undefined) {
          plat.life -= 0.05; 
        }
      }

      // Reduz o timer do boost a cada frame
      if (p.boostTimer > 0) p.boostTimer--;

      if (keys.current.up && groundedThisFrame) {
        // Reduz o pulo no gelo em 30%
        let currentJump = p.isOnIce ? p.jumpPower * 0.7 : p.jumpPower;
        
        // Se o boost estiver ativo, ele ignora o debuff do gelo e pula super alto
        p.vy = p.boostTimer > 0 ? p.jumpPower * 1.6 : currentJump;
      }

      p.vy += p.gravity;
      if (p.vy > 12) p.vy = 12; 
      p.y += p.vy;

      const targetCameraY = p.y - GAME_HEIGHT * 0.5;
      if (targetCameraY < s.cameraY) {
        s.cameraY = targetCameraY;
      }

      if (p.y > s.cameraY + GAME_HEIGHT + 50) {
        isGameOver = true;
        onDieRef.current(); // Chama com Ref
        return;
      }

      for (let door of s.doors) {
        if (!door.used && p.x < door.x + door.w && p.x + p.w > door.x && p.y < door.y + door.h && p.y + p.h > door.y) {
          s.doors.forEach(d => d.used = true);
          door.color = "#22c55e"; 
          
          const chosenOption = levelDataRef.current.options[door.optionIndex];
          
          // Se a resposta for certa, ganha 3 segundos (180 frames) de Super Pulo!
          if (chosenOption.isCorrect) {
            s.player.boostTimer = 180;
          }
          
          onChoiceRef.current(chosenOption); // Chama com Ref
        }
      }
      
      generateWorld();
    };

    const draw = (ctx) => {
      const s = state.current;
      const data = levelDataRef.current;

      const isHigh = scoreRef.current >= 5;
      ctx.fillStyle = isHigh ? '#1e1b4b' : '#e0f2fe'; 
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      ctx.save();
      ctx.translate(0, -s.cameraY);

      for (let plat of s.platforms) {
        if (plat.life !== undefined && plat.life <= 0) continue; 
        
        ctx.globalAlpha = Math.max(0, plat.life !== undefined ? plat.life : 1.0); 
        
        if (plat.type === 'ice') {
          ctx.fillStyle = '#bae6fd'; 
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(plat.x, plat.y, plat.w, 4); 
        } else if (plat.type === 'fragile') {
          ctx.fillStyle = '#9a3412'; 
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          ctx.strokeStyle = '#431407';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(plat.x + 10, plat.y); ctx.lineTo(plat.x + 20, plat.y + plat.h);
          ctx.moveTo(plat.x + plat.w - 15, plat.y); ctx.lineTo(plat.x + plat.w - 5, plat.y + plat.h);
          ctx.stroke();
        } else if (plat.type === 'bounce') {
          ctx.fillStyle = '#ec4899'; // Rosa (Mola)
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          ctx.fillStyle = '#fbcfe8'; // Detalhe da mola
          ctx.fillRect(plat.x + plat.w / 2 - 10, plat.y - 5, 20, 5);
        } else if (plat.type === 'moving') {
          ctx.fillStyle = '#64748b'; // Cinza metálico
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          ctx.fillStyle = '#94a3b8'; // Detalhe industrial
          ctx.fillRect(plat.x + 5, plat.y + 5, plat.w - 10, 5);
        } else {
          ctx.fillStyle = isHigh ? '#475569' : '#22c55e'; 
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          if (plat.h > 10) {
            ctx.fillStyle = isHigh ? '#1e293b' : '#854d0e'; 
            ctx.fillRect(plat.x, plat.y + 8, plat.w, plat.h - 8);
          }
        }
        ctx.globalAlpha = 1.0;
      }

      for (let door of s.doors) {
        ctx.globalAlpha = door.used ? 0.3 : 1.0; 
        ctx.fillStyle = door.color;
        ctx.fillRect(door.x, door.y, door.w, door.h);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(door.label, door.x + door.w / 2, door.y - 15);
        
        ctx.fillStyle = isHigh ? '#cbd5e1' : '#1f2937';
        ctx.font = 'bold 18px sans-serif';
        
        if (!door.used) {
          const text = data.options[door.optionIndex].text;
          ctx.fillText(text.substring(0, 22) + '...', door.x + door.w / 2, door.y + door.h + 30);
        }
        ctx.globalAlpha = 1.0;
      }

      const p = s.player;
      
      // Efeito visual do Super Pulo (Aura brilhante e texto)
      if (p.boostTimer > 0) {
        const pulse = 0.4 + Math.sin(Date.now() / 100) * 0.3;
        ctx.fillStyle = `rgba(250, 204, 21, ${pulse})`; // Amarelo brilhante
        ctx.fillRect(p.x - 8, p.y - 8, p.w + 16, p.h + 16);
        
        ctx.fillStyle = '#f59e0b';
        ctx.font = '900 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SUPER PULO!', p.x + p.w / 2, p.y - 15);
      }

      ctx.fillStyle = p.isOnIce ? '#38bdf8' : '#f59e0b'; 
      ctx.fillRect(p.x, p.y, p.w, p.h);
      
      ctx.fillStyle = 'white';
      const lookDir = p.vx < -1 ? -1 : p.vx > 1 ? 1 : 0;
      ctx.fillRect(p.x + 8 + lookDir * 4, p.y + 8, 8, 12); 
      ctx.fillRect(p.x + 24 + lookDir * 4, p.y + 8, 8, 12); 
      ctx.fillStyle = 'black';
      ctx.fillRect(p.x + 10 + lookDir * 6, p.y + 12, 4, 4);
      ctx.fillRect(p.x + 26 + lookDir * 6, p.y + 12, 4, 4);

      ctx.restore(); 

      const altitude = Math.floor(Math.abs(s.cameraY) / 10);
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(GAME_WIDTH - 120, GAME_HEIGHT - 40, 110, 30);
      ctx.fillStyle = 'white';
      ctx.font = '16px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${altitude}m`, GAME_WIDTH - 20, GAME_HEIGHT - 20);
    };

    const gameLoop = () => {
      if (isGameOver) return;
      updatePhysics();
      draw(ctx);
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, []); // <-- Agora a lista de dependências está vazia! Ele nunca vai reiniciar acidentalmente.

  const handleTouch = (key, isDown) => {
    keys.current[key] = isDown;
  };

  return (
    <div className="relative h-full w-full bg-gray-900 flex flex-col items-center justify-center">
      <div className="absolute top-0 left-0 w-full p-2 md:p-4 flex justify-between items-start pointer-events-none z-10 max-w-5xl mx-auto">
        <div className="bg-white/95 p-3 md:p-5 rounded-2xl shadow-2xl border-b-4 border-green-500 pointer-events-auto max-w-[70%]">
          <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
            {levelData.theme}
          </span>
          <p className="text-sm md:text-xl font-bold text-gray-800 leading-snug">
            {levelData.problem}
          </p>
          <div className="mt-3 flex flex-col gap-2 border-t border-gray-100 pt-3">
            <div className="flex items-center gap-2">
              <span className="bg-blue-500 text-white w-6 h-6 flex items-center justify-center rounded font-bold text-xs shrink-0">A</span>
              <span className="text-xs md:text-sm text-gray-600 font-semibold">{levelData.options[0].text}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-purple-500 text-white w-6 h-6 flex items-center justify-center rounded font-bold text-xs shrink-0">B</span>
              <span className="text-xs md:text-sm text-gray-600 font-semibold">{levelData.options[1].text}</span>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 px-4 md:px-6 py-3 rounded-2xl shadow-xl border-2 border-gray-700 flex flex-col items-center pointer-events-auto">
          <span className="text-gray-400 text-xs font-bold uppercase mb-1">Acertos</span>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 md:w-8 md:h-8 text-yellow-400" />
            <span className="font-black text-white text-2xl md:text-4xl">{score}</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl aspect-[3/4] md:aspect-[16/9] relative bg-black shadow-2xl rounded-lg overflow-hidden border-4 border-gray-700">
        <canvas ref={canvasRef} width={800} height={600} className="w-full h-full object-fill bg-blue-50" />
      </div>

      <div className="absolute bottom-6 left-0 w-full flex justify-between px-6 md:hidden z-10 pointer-events-none">
        <div className="flex gap-4 pointer-events-auto">
          <button 
            onTouchStart={() => handleTouch('left', true)} onTouchEnd={() => handleTouch('left', false)}
            className="w-16 h-16 bg-white/30 active:bg-white/60 rounded-full flex items-center justify-center backdrop-blur border border-white/40"
          >
            <ChevronLeft className="w-10 h-10 text-white" />
          </button>
          <button 
            onTouchStart={() => handleTouch('right', true)} onTouchEnd={() => handleTouch('right', false)}
            className="w-16 h-16 bg-white/30 active:bg-white/60 rounded-full flex items-center justify-center backdrop-blur border border-white/40"
          >
            <ChevronRight className="w-10 h-10 text-white" />
          </button>
        </div>
        <div className="pointer-events-auto">
          <button 
            onTouchStart={() => handleTouch('up', true)} onTouchEnd={() => handleTouch('up', false)}
            className="w-20 h-20 bg-green-500/60 active:bg-green-600/80 rounded-full flex items-center justify-center backdrop-blur border-2 border-green-400"
          >
            <ChevronUp className="w-12 h-12 text-white" />
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/40 text-sm hidden md:block">
        Use as setas (⬅️ ➡️) para mover e (⬆️) para pular. Cuidado com o Gelo e as madeiras Frágeis!
      </div>
    </div>
  );
}