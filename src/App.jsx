import { useState, useEffect } from 'react'
import './App.css'

function App() {
const [count, setCount] = useState(0);
const [status, setStatus] = useState('Малыш Лабубу');
const [design, setDesign] = useState('bg-pink-900 border-pink-400');
const [progress, setProgress] = useState(0);
const [nextLevel, setNextLevel] = useState(20);
const [isClicking, setIsClicking] = useState(false);

// Система улучшений
const [clickPower, setClickPower] = useState(1);
const [autoClicker, setAutoClicker] = useState(0);
const [upgradeLevels, setUpgradeLevels] = useState({
    click: { level: 0, cost: 15, power: 1 },
    auto: { level: 0, cost: 30, power: 1 },
    magic: { level: 0, cost: 80, power: 0 }
});

const levels = [
    { threshold: 20, title: 'Подросток Лабубу', color: 'bg-purple-900 border-purple-400' },
    { threshold: 50, title: 'Взрослый Лабубу', color: 'bg-blue-900 border-blue-400' },
    { threshold: 150, title: 'Звезда Лабубу', color: 'bg-indigo-900 border-indigo-400' },
    { threshold: 500, title: 'Суперзвезда', color: 'bg-yellow-900 border-yellow-400' },
    { threshold: 665, title: '😈 Лабубу', color: 'bg-red-900 border-red-600' },
    { threshold: 667, title: 'Суперзвезда', color: 'bg-yellow-900 border-yellow-400' },
    { threshold: 1500, title: 'Король Лабубу', color: 'bg-gradient-to-r from-purple-900 to-pink-900 border-pink-300' },
];

// Автокликер
useEffect(() => {
    if (autoClicker > 0) {
     const interval = setInterval(() => {
        setCount(prev => prev + autoClicker);
     }, 1000);
     return () => clearInterval(interval);
    }
}, [autoClicker]);

useEffect(() => {
    const currentLevel = levels.findLast(level => count >= level.threshold);
    const nextLevelData = levels.find(level => level.threshold > count);
    
    if (nextLevelData) {
     const prevLevel = levels.findLast(level => level.threshold < nextLevelData.threshold);
     const prevThreshold = prevLevel ? prevLevel.threshold : 0;
     const progressValue = ((count - prevThreshold) / (nextLevelData.threshold - prevThreshold)) * 100;
     setProgress(progressValue);
     setNextLevel(nextLevelData.threshold);
    } else {
     setProgress(100);
     setNextLevel('МАКСИМУМ');
    }
}, [count]);

const handleClick = () => {
    setCount(count + clickPower);
    
    // Анимация клика
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 600);
    
    const newLevel = levels.find(level => count + clickPower === level.threshold);
    if (newLevel) {
     setStatus(newLevel.title);
     setDesign(newLevel.color);
    }
}

const handleUpgrade = () => {
    if (count >= 10) {
     setCount(count - 10);
     const labubuColors = [
        'bg-pink-900 border-pink-400',
        'bg-purple-900 border-purple-400',
        'bg-blue-900 border-blue-400',
        'bg-indigo-900 border-indigo-400',
        'bg-rose-900 border-rose-300'
     ];
     const randomColor = labubuColors[Math.floor(Math.random() * labubuColors.length)];
     setDesign(randomColor);
    }
}

const purchaseUpgrade = (type) => {
    const upgrade = upgradeLevels[type];
    if (count >= upgrade.cost) {
     setCount(count - upgrade.cost);
    
     // Обновляем уровень улучшения
     const newLevel = upgrade.level + 1;
     const newCost = Math.floor(upgrade.cost * 1.8);
     const newPower = type === 'magic' ? 0 : upgrade.power + (type === 'click' ? 1 : 1);
    
     setUpgradeLevels(prev => ({
        ...prev,
        [type]: {
         level: newLevel,
         cost: newCost,
         power: newPower
        }
     }));

     // Применяем улучшение
     if (type === 'click') {
        setClickPower(clickPower + 1);
     } else if (type === 'auto') {
        setAutoClicker(autoClicker + 1);
     } else if (type === 'magic') {
        const specialColors = [
         'bg-gradient-to-r from-purple-900 to-pink-900 border-pink-400',
         'bg-gradient-to-r from-blue-900 to-indigo-900 border-indigo-300',
         'bg-gradient-to-r from-rose-900 to-pink-900 border-rose-400',
         'bg-gradient-to-r from-fuchsia-900 to-purple-900 border-fuchsia-300'
        ];
        setDesign(specialColors[newLevel % specialColors.length]);
     }
    }
}

const getLabubuGlow = () => {
    if (design.includes('pink')) return 'shadow-[0_0_20px_#ff69b4]';
    if (design.includes('purple')) return 'shadow-[0_0_20px_#9370db]';
    if (design.includes('blue')) return 'shadow-[0_0_20px_#4169e1]';
    if (design.includes('indigo')) return 'shadow-[0_0_20px_#4b0082]';
    if (design.includes('rose')) return 'shadow-[0_0_20px_#ff007f]';
    if (design.includes('fuchsia')) return 'shadow-[0_0_20px_#ff00ff]';
    if (design.includes('yellow')) return 'shadow-[0_0_20px_#ffff00]';
    if (design.includes('red')) return 'shadow-[0_0_20px_#ff0000]';
    return 'shadow-[0_0_20px_#ff69b4]';
}

const getUpgradeInfo = (type) => {
    const upgrade = upgradeLevels[type];
    switch (type) {
     case 'click':
        return {
         name: `Сила клика ${upgrade.level > 0 ? `Ур. ${upgrade.level + 1}` : ''}`,
         description: `+${upgrade.power + 1} к клику`,
         cost: upgrade.cost,
         icon: '✨'
        };
     case 'auto':
        return {
         name: `Автоклик ${upgrade.level > 0 ? `Ур. ${upgrade.level + 1}` : ''}`,
         description: `+${upgrade.power + 1}/сек`,
         cost: upgrade.cost,
         icon: '🔄'
        };
     case 'magic':
        return {
         name: `Магия ${upgrade.level > 0 ? `Ур. ${upgrade.level + 1}` : ''}`,
         description: 'Особая расцветка',
         cost: upgrade.cost,
         icon: '🎀'
        };
     default:
        return { name: '', description: '', cost: 0, icon: '' };
    }
}

return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-blue-900 flex items-center justify-center p-4">
     <div className="flex flex-col items-center space-y-6 backdrop-blur-sm bg-black/40 p-6 rounded-2xl border border-purple-500 max-w-md w-full">
        {/* Заголовок */}
        <h1 className="text-3xl font-bold text-pink-300 tracking-wider text-center">
         МАГИЯ ЛАБУБУ
        </h1>
        
        {/* Прогресс бар */}
        <div className="w-full space-y-2">
         <div className="flex justify-between text-sm text-pink-200">
            <span>Уровень Магии</span>
            <span>Следующий: {nextLevel}</span>
         </div>
         <div className="w-full bg-gray-700 rounded-full h-3">
            <div
             className="bg-gradient-to-r from-pink-400 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
             style={{ width: `${progress}%` }}
            ></div>
         </div>
        </div>

        {/* Лабубу с анимацией */}
        <div className={`${design} ${getLabubuGlow()} rounded-full h-[200px] w-[200px] flex
         items-center justify-center text-6xl font-bold text-white cursor-pointer
         border-8 select-none transition-all duration-300
         relative overflow-hidden ${isClicking ? 'animate-click' : 'hover:scale-105'}`}
         onClick={handleClick}>
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent rotate-45"></div>
         {count}
        </div>

        {/* Статус */}
        <div className="text-center space-y-2">
         <span className="text-pink-300 font-medium text-lg block">
            {status}
         </span>
         <span className="text-purple-300 text-sm block">
            Очки Магии: {count}
         </span>
         <div className="text-gray-300 text-xs">
            Сила клика: {clickPower} | Автоклик: {autoClicker}/сек
         </div>
        </div>

        {/* Кнопка смены цвета */}
        <button
         onClick={handleUpgrade}
         className="bg-gradient-to-r from-pink-600 to-purple-800 hover:from-pink-500 hover:to-purple-700
                 text-white font-bold py-2 px-4 rounded-lg border-2 border-pink-400
                 transition-all duration-200 hover:scale-105 hover:shadow-[0_0_15px_#ff69b4]
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                 w-full text-sm"
         disabled={count < 10}
        >
         {count >= 10 ? (
            <span className="flex items-center justify-center space-x-2">
             <span>🎨 Случайный цвет</span>
             <span className="text-pink-300">-10</span>
            </span>
         ) : (
            "🎨 Нужно 10 очков"
         )}
        </button>

        {/* Улучшения */}
        <div className="w-full space-y-3 pt-4 border-t border-purple-700">
         <h3 className="text-pink-300 font-bold text-center text-sm">УЛУЧШЕНИЯ</h3>
         <div className="grid grid-cols-1 gap-2">
            {/* Усилитель клика */}
            <button
             onClick={() => purchaseUpgrade('click')}
             className={`bg-gradient-to-r from-pink-600 to-pink-800 hover:from-pink-500 hover:to-pink-700
                     text-white font-bold py-2 px-3 rounded-lg border-2 transition-all duration-200
                     hover:scale-105 text-xs flex items-center justify-between
                     ${count >= upgradeLevels.click.cost
                         ? 'border-pink-400 hover:shadow-[0_0_10px_#ff69b4]'
                         : 'border-gray-500 opacity-60'}`}
             disabled={count < upgradeLevels.click.cost}
            >
             <span className="flex items-center space-x-2">
                <span>✨</span>
                <span>{getUpgradeInfo('click').name}</span>
             </span>
             <span className="text-pink-300">-{upgradeLevels.click.cost}</span>
            </button>

            {/* Автокликер */}
            <button
             onClick={() => purchaseUpgrade('auto')}
             className={`bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700
                     text-white font-bold py-2 px-3 rounded-lg border-2 transition-all duration-200
                     hover:scale-105 text-xs flex items-center justify-between
                     ${count >= upgradeLevels.auto.cost
                         ? 'border-purple-400 hover:shadow-[0_0_10px_#9370db]'
                         : 'border-gray-500 opacity-60'}`}
             disabled={count < upgradeLevels.auto.cost}
            >
             <span className="flex items-center space-x-2">
                <span>🔄</span>
                <span>{getUpgradeInfo('auto').name}</span>
             </span>
             <span className="text-purple-300">-{upgradeLevels.auto.cost}</span>
            </button>

            {/* Магия */}
            <button
             onClick={() => purchaseUpgrade('magic')}
             className={`bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-500 hover:to-indigo-700
                     text-white font-bold py-2 px-3 rounded-lg border-2 transition-all duration-200
                     hover:scale-105 text-xs flex items-center justify-between
                     ${count >= upgradeLevels.magic.cost
                         ? 'border-indigo-400 hover:shadow-[0_0_10px_#4b0082]'
                         : 'border-gray-500 opacity-60'}`}
             disabled={count < upgradeLevels.magic.cost}
            >
             <span className="flex items-center space-x-2">
                <span>🎀</span>
                <span>{getUpgradeInfo('magic').name}</span>
             </span>
             <span className="text-indigo-300">-{upgradeLevels.magic.cost}</span>
            </button>
         </div>
        </div>

        {/* Информация об улучшениях */}
        <div className="text-gray-300 text-xs text-center">
         <div className="grid grid-cols-3 gap-4 text-center">
            <div>
             <div className="text-pink-300">✨ Ур. {upgradeLevels.click.level}</div>
             <div className="text-xs">+{clickPower}</div>
            </div>
            <div>
             <div className="text-purple-300">🔄 Ур. {upgradeLevels.auto.level}</div>
             <div className="text-xs">+{autoClicker}/сек</div>
            </div>
            <div>
             <div className="text-indigo-300">🎀 Ур. {upgradeLevels.magic.level}</div>
             <div className="text-xs">стиль</div>
            </div>
         </div>
        </div>
     </div>
    </div>
)
}

export default App