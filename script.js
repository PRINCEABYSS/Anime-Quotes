// Основной класс приложения
class QuoteGenerator {
    constructor() {
        this.quotes = [
    "Не бывает правильного выбора. Мы лишь делаем выбор, а потом делаем его правильным. - Lelouch vi Britannia (Code Geass)",
    "Если ты не можешь сделать что-то хорошо, не делай этого в одиночку. - Naruto Uzumaki (Naruto)",
    "Сила не в том, чтобы никогда не падать, а в том, чтобы подниматься каждый раз, когда падаешь. - Monkey D. Luffy (One Piece)",
    "Мир жесток, но в нем все же есть красота. - Mikasa Ackerman (Attack on Titan)",
    "Неважно, сколько раз ты умрешь, я всегда буду спасать тебя. - Subaru Natsuki (Re:Zero)",
    "Настоящая сила приходит не тогда, когда ты побеждаешь, а когда ты продолжаешь идти после поражения. - Guts (Berserk)",
    "Если ты не готов умереть за что-то, ты не достоин жить. - Erwin Smith (Attack on Titan)",
    "Лучше быть ненавистным за то, кто ты есть, чем быть любимым за то, кем ты не являешься. - Gintoki Sakata (Gintama)",
    "Слезы — это признак того, что твое сердце еще живо. - Kaneki Ken (Tokyo Ghoul)",
    "Даже если весь мир станет твоим врагом, я буду на твоей стороне. - Rem (Re:Zero)",
    "Не существует такой вещи, как совершенное счастье. - L (Death Note)",
    "Иногда нужно сражаться, даже если ты знаешь, что проиграешь. - Ichigo Kurosaki (Bleach)",
    "Мечты — это не то, что ты видишь во сне, а то, что не дает тебе спать. - Killua Zoldyck (Hunter x Hunter)",
    "Если ты не можешь победить демона, стань им сам. - Alucard (Hellsing)",
    "Истинная сила — это не в победе над другими, а в победе над самим собой. - Saitama (One Punch Man)",
    "Никто не рождается в этом мире, чтобы быть одиноким. - Jaguar Jun (One Piece)",
    "Когда ты ударяешься о каменное дно, единственное направление, в котором можно двигаться, — это вверх. - Edward Elric (Fullmetal Alchemist)",
    "Смерть не является концом, пока ты живешь в сердцах тех, кто остался. - Itachi Uchiha (Naruto)",
    "Иногда самый мудрый поступок — это признать, что ты не прав. - Shoyo Hinata (Haikyuu!!)",
    "Если ты не можешь изменить ситуацию, измени свое отношение к ней. - Karma Akabane (Assassination Classroom)",
    "Сила — это не только физическая мощь, но и сила воли. - All Might (My Hero Academia)",
    "Даже самый темный час длится всего 60 минут. - Homura Akemi (Madoka Magica)",
    "Не существует коротких путей к настоящей силе. - Rock Lee (Naruto)",
    "Иногда нужно потерять все, чтобы понять истинную ценность чего-то. - Eren Yeager (Attack on Titan)",
    "Судьба — это не то, что дано, а то, что создается. - Okabe Rintarou (Steins;Gate)",
    "Лучше прожить короткую, но яркую жизнь, чем долгую и скучную. - Vash the Stampede (Trigun)",
    "Истинная храбрость — это не отсутствие страха, а способность действовать, несмотря на него. - Yusuke Urameshi (Yu Yu Hakusho)",
    "Каждый человек — герой своей собственной истории. - Mugen (Samurai Champloo)",
    "Иногда самые слабые люди оказываются самыми сильными. - Maka Albarn (Soul Eater)",
    "Не важно, насколько ты силен, важно, насколько ты готов защищать то, что дорого. - Natsu Dragneel (Fairy Tail)",
    "Прошлое нельзя изменить, но можно изменить будущее. - Kurisu Makise (Steins;Gate)",
    "Даже если ты один, ты не одинок, пока у тебя есть мечты. - Simon (Gurren Lagann)",
    "Настоящая дружба не знает расстояний. - Ace (One Piece)",
    "Иногда нужно сломаться, чтобы стать сильнее. - Ken Kaneki (Tokyo Ghoul)",
    "Лучший способ предсказать будущее — создать его самому. - Sora (No Game No Life)",
    "Не существует безнадежных ситуаций, есть только люди, которые потеряли надежду. - Koro-sensei (Assassination Classroom)",
    "Сила приходит в ответ на необходимость, а не в ответ на желание. - Gon Freecss (Hunter x Hunter)",
    "Иногда самые простые ответы оказываются самыми правильными. - Luffy (One Piece)",
    "Жизнь — это не поиск себя, а создание себя. - Saber (Fate/stay night)",
    "Даже если небо упадет на землю, я найду способ выжить. - Alibaba Saluja (Magi)",
    "Не существует неправильного пути, если он ведет тебя к твоей мечте. - Sanji (One Piece)",
    "Иногда нужно рискнуть всем, чтобы защитить то, что важно. - Levi Ackerman (Attack on Titan)",
    "Сила — это не только в победах, но и в том, чтобы подниматься после поражений. - Asta (Black Clover)",
    "Каждая встреча неизбежна, а каждое расставание предопределено. - Spike Spiegel (Cowboy Bebop)",
    "Не бойся совершать ошибки, бойся не извлекать из них уроки. - Kakashi Hatake (Naruto)",
    "Истинная красота заключается в несовершенстве. - Violet Evergarden (Violet Evergarden)",
    "Иногда нужно пройти через ад, чтобы стать сильнее. - Escanor (Seven Deadly Sins)",
    "Лучший воин — не тот, кто всегда побеждает, а тот, кто никогда не сдается. - Goku (Dragon Ball)",
    "Смысл жизни в том, чтобы найти то, ради чего стоит умереть. - Thorfinn (Vinland Saga)",
    "Даже самая длинная дорога начинается с первого шага. - Roronoa Zoro (One Piece)",
    "Не важно, сколько у тебя врагов, важно, сколько у тебя друзей. - Naruto Uzumaki (Naruto)",
    "Иногда нужно стать монстром, чтобы победить монстра. - Alucard (Hellsing)",
    "Сила воли может преодолеть любые преграды. - Tanjiro Kamado (Demon Slayer)",
    "Каждый человек заслуживает второго шанса. - Vash the Stampede (Trigun)",
    "Истинная мощь заключается в контроле над собой. - Gojo Satoru (Jujutsu Kaisen)",
    "Не существует ничего невозможного для того, кто верит. - Natsu Dragneel (Fairy Tail)",
    "Иногда нужно потерять все, чтобы обрести себя. - Rei Kiriyama (March Comes in Like a Lion)",
    "Лучшая месть — это огромный успех. - Lelouch vi Britannia (Code Geass)",
    "Сила — это не только физическая мощь, но и умение понимать других. - Shoto Todoroki (My Hero Academia)",
    "Даже обычный человек может изменить мир, если будет достаточно упрям. - Eikichi Onizuka (Great Teacher Onizuka)",
    "Следуй за своим сердцем, но не забывай брать с собой мозги. - Shanks (One Piece)",
    "Настоящая сила рождается из желания защищать, а не разрушать. - Miroku (Inuyasha)",
    "Иногда молчание говорит громче слов. - Kurapika (Hunter x Hunter)",
    "Жизнь подобна боулингу - важно не сколько кеглей ты собьешь, а как ты бросаешь шар. - Haruhi Suzumiya (The Melancholy of Haruhi Suzumiya)",
    "Самые темные ночи рождают самые яркие звезды. - Brooke (One Piece)",
    "Не бойся идти медленно, бойся стоять на месте. - Shigeo Kageyama (Mob Psycho 100)",
		"Страх — это не зло. Он говорит тебе, в чем твоя слабость. И как только ты узнаешь свою слабость, ты сможешь стать сильнее, а также добрее. — Гильдарц Клайв (Хвост Феи)"
];
        
        this.currentQuote = '';
        this.usedQuotes = new Set(); // Множество для отслеживания использованных цитат
        this.app = document.getElementById('app');
        this.particles = [];
        
        this.init();
    }
    
    init() {
        this.createBackground();
        this.createStyles();
        this.createLayout();
        this.bindEvents();
        this.generateRandomQuote();
        this.animateBackground();
    }
    
    createBackground() {
        // Создаем canvas для анимированного фона
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
        `;
        document.body.appendChild(this.canvas);
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // Создаем частицы
        this.createParticles();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                color: this.getRandomParticleColor(),
                opacity: Math.random() * 0.5 + 0.2,
                pulseSpeed: Math.random() * 0.02 + 0.01
            });
        }
    }
    
    getRandomParticleColor() {
        const colors = [
            'rgba(255, 107, 107, OPACITY)',    // Аниме-розовый
            'rgba(76, 201, 240, OPACITY)',     // Аниме-голубой
            'rgba(255, 206, 103, OPACITY)',    // Аниме-желтый
            'rgba(102, 126, 234, OPACITY)',    // Аниме-фиолетовый
            'rgba(72, 219, 251, OPACITY)',     // Бирюзовый
            'rgba(255, 159, 243, OPACITY)'     // Ярко-розовый
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animateBackground() {
        const animate = () => {
            this.ctx.fillStyle = 'rgba(25, 25, 35, 0.05)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            
            // Рисуем градиентные волны
            this.drawWaves();
            
            // Обновляем и рисуем частицы
            this.updateParticles();
            
            requestAnimationFrame(animate);
        };
        animate();
    }
    
    drawWaves() {
        const time = Date.now() * 0.001;
        
        // Первая волна - розовая (аниме-тематика)
        this.drawWave(
            time * 0.5, 
            0.3, 
            'rgba(255, 107, 107, 0.1)',
            this.canvas.height * 0.7
        );
        
        // Вторая волна - голубая
        this.drawWave(
            time * 0.7, 
            0.4, 
            'rgba(76, 201, 240, 0.08)',
            this.canvas.height * 0.8
        );
        
        // Третья волна - фиолетовая
        this.drawWave(
            time * 0.9, 
            0.5, 
            'rgba(102, 126, 234, 0.06)',
            this.canvas.height * 0.9
        );
    }
    
    drawWave(time, frequency, color, baseHeight) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, baseHeight);
        
        for (let x = 0; x < this.canvas.width; x += 10) {
            const y = baseHeight + Math.sin(x * frequency * 0.01 + time) * 30;
            this.ctx.lineTo(x, y);
        }
        
        this.ctx.lineTo(this.canvas.width, this.canvas.height);
        this.ctx.lineTo(0, this.canvas.height);
        this.ctx.closePath();
        
        this.ctx.fillStyle = color;
        this.ctx.fill();
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            // Обновляем позицию
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Пульсация размера и прозрачности
            particle.opacity = 0.2 + Math.sin(Date.now() * particle.pulseSpeed) * 0.3;
            particle.size = 1 + Math.sin(Date.now() * particle.pulseSpeed * 2) * 2;
            
            // Проверяем границы
            if (particle.x < 0 || particle.x > this.canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.speedY *= -1;
            
            // Ограничиваем позицию
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
            
            // Рисуем частицу
            this.drawParticle(particle);
        });
    }
    
    drawParticle(particle) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        const color = particle.color.replace('OPACITY', particle.opacity);
        this.ctx.fillStyle = color;
        this.ctx.fill();
        
        // Добавляем свечение
        const gradient = this.ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, color.replace('OPACITY', '0'));
        
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
    }
    
    createStyles() {
        const styles = `
            <style>
                body {
                    margin: 0;
                    padding: 0;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    min-height: 100vh;
                    overflow-x: hidden;
                    position: relative;
                }
                
                body::before {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: 
                        radial-gradient(circle at 20% 80%, rgba(255, 107, 107, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(76, 201, 240, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
                        linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
                    z-index: -2;
                }
                
                .container {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(20px);
                    border-radius: 25px;
                    padding: 50px;
                    box-shadow: 
                        0 25px 50px rgba(0, 0, 0, 0.25),
                        0 0 100px rgba(255, 107, 107, 0.15);
                    max-width: 800px;
                    width: 85%;
                    text-align: center;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    position: relative;
                    overflow: hidden;
                    margin: 40px auto;
                }
                
                .container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255, 255, 255, 0.4),
                        transparent
                    );
                    transition: left 0.6s ease;
                }
                
                .container:hover::before {
                    left: 100%;
                }
                
                .title {
                    color: #2d3748;
                    margin-bottom: 40px;
                    font-size: 3em;
                    font-weight: 700;
                    background: linear-gradient(135deg, #ff6b6b 0%, #4cc9f0 50%, #667eea 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                    position: relative;
                }
                
                .title::after {
                    content: '🎌';
                    position: absolute;
                    right: -40px;
                    top: 0;
                    font-size: 0.8em;
                    animation: float 3s ease-in-out infinite;
                }
                
                .quote-box {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    padding: 40px;
                    border-radius: 20px;
                    border-left: 6px solid #ff6b6b;
                    margin-bottom: 40px;
                    min-height: 150px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    box-shadow: 
                        inset 0 2px 10px rgba(0, 0, 0, 0.05),
                        0 5px 20px rgba(0, 0, 0, 0.1);
                }
                
                .quote-box::before {
                    content: '"';
                    position: absolute;
                    top: 20px;
                    left: 20px;
                    font-size: 4em;
                    color: #ff6b6b;
                    opacity: 0.2;
                    font-family: serif;
                }
                
                .quote-text {
                    font-size: 1.4em;
                    line-height: 1.7;
                    color: #4a5568;
                    font-style: italic;
                    font-weight: 500;
                    position: relative;
                    z-index: 1;
                }
                
                .quote-info {
                    margin-top: 15px;
                    font-size: 0.9em;
                    color: #718096;
                    font-weight: 600;
                }
                
                .buttons {
                    display: flex;
                    gap: 20px;
                    justify-content: center;
                    flex-wrap: wrap;
                    margin-bottom: 30px;
                }
                
                .btn {
                    padding: 15px 35px;
                    border: none;
                    border-radius: 50px;
                    font-size: 1.1em;
                    cursor: pointer;
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    font-weight: 600;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                }
                
                .btn::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
                    transition: left 0.6s ease;
                }
                
                .btn:hover::before {
                    left: 100%;
                }
                
                .btn-primary {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%);
                    color: white;
                }
                
                .btn-secondary {
                    background: linear-gradient(135deg, #4cc9f0 0%, #67d9f5 100%);
                    color: white;
                }
                
                .btn-reset {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                
                .btn:hover {
                    transform: translateY(-5px) scale(1.05);
                    box-shadow: 
                        0 20px 40px rgba(0, 0, 0, 0.3),
                        0 0 30px rgba(255, 107, 107, 0.4);
                }
                
                .btn:active {
                    transform: translateY(-2px) scale(1.02);
                }
                
                .stats {
                    display: flex;
                    justify-content: space-around;
                    margin: 20px 0;
                    padding: 20px;
                    background: rgba(248, 249, 250, 0.8);
                    border-radius: 15px;
                    font-weight: 600;
                    color: #4a5568;
                }
                
                .stat-item {
                    text-align: center;
                }
                
                .stat-number {
                    font-size: 2em;
                    color: #ff6b6b;
                    font-weight: 700;
                }
                
                .history-section {
                    margin-top: 40px;
                    text-align: left;
                    background: rgba(248, 249, 250, 0.8);
                    border-radius: 15px;
                    padding: 25px;
                    backdrop-filter: blur(10px);
                }
                
                .history-title {
                    color: #2d3748;
                    margin-bottom: 20px;
                    font-size: 1.4em;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .history-title::before {
                    content: '📖';
                    font-size: 1.2em;
                }
                
                .history-list {
                    max-height: 250px;
                    overflow-y: auto;
                    background: rgba(255, 255, 255, 0.6);
                    padding: 20px;
                    border-radius: 10px;
                    border: 1px solid rgba(0, 0, 0, 0.1);
                }
                
                .history-item {
                    padding: 12px;
                    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
                    color: #4a5568;
                    font-size: 0.95em;
                    transition: all 0.3s ease;
                    border-radius: 8px;
                    margin-bottom: 8px;
                }
                
                .history-item:hover {
                    background: rgba(255, 107, 107, 0.1);
                    transform: translateX(5px);
                }
                
                .history-item:last-child {
                    border-bottom: none;
                    margin-bottom: 0;
                }
                
                .hotkey-hint {
                    margin-top: 20px;
                    color: #718096;
                    font-size: 0.9em;
                    opacity: 0.8;
                }
                
                /* Анимации */
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-10px) rotate(5deg); }
                }
                
                @keyframes glow {
                    0%, 100% { box-shadow: 0 0 20px rgba(255, 107, 107, 0.3); }
                    50% { box-shadow: 0 0 40px rgba(255, 107, 107, 0.6); }
                }
                
                @keyframes slideIn {
                    from { 
                        transform: translateX(100%); 
                        opacity: 0; 
                    }
                    to { 
                        transform: translateX(0); 
                        opacity: 1; 
                    }
                }
                
                @keyframes slideOut {
                    from { 
                        transform: translateX(0); 
                        opacity: 1; 
                    }
                    to { 
                        transform: translateX(100%); 
                        opacity: 0; 
                    }
                }
                
                /* Полоса прокрутки */
                .history-list::-webkit-scrollbar {
                    width: 8px;
                }
                
                .history-list::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.1);
                    border-radius: 4px;
                }
                
                .history-list::-webkit-scrollbar-thumb {
                    background: linear-gradient(135deg, #ff6b6b, #4cc9f0);
                    border-radius: 4px;
                }
                
                .history-list::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(135deg, #4cc9f0, #ff6b6b);
                }
                
                @media (max-width: 768px) {
                    .container {
                        padding: 30px 20px;
                        width: 90%;
                        margin: 20px auto;
                    }
                    
                    .title {
                        font-size: 2.2em;
                    }
                    
                    .quote-text {
                        font-size: 1.2em;
                    }
                    
                    .buttons {
                        flex-direction: column;
                        align-items: center;
                    }
                    
                    .btn {
                        width: 100%;
                        max-width: 300px;
                    }
                    
                    .stats {
                        flex-direction: column;
                        gap: 15px;
                    }
                }
            </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', styles);
    }
    
    createLayout() {
        const layout = `
            <div class="container">
                <h1 class="title">Аниме Цитаты</h1>
                
                <div class="stats">
                    <div class="stat-item">
                        <div class="stat-number" id="totalQuotes">${this.quotes.length}</div>
                        <div>Всего цитат</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number" id="usedQuotes">0</div>
                        <div>Использовано</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number" id="remainingQuotes">${this.quotes.length}</div>
                        <div>Осталось</div>
                    </div>
                </div>
                
                <div class="quote-box">
                    <div>
                        <p class="quote-text" id="quoteDisplay">Нажмите кнопку для генерации цитаты</p>
                        <div class="quote-info" id="quoteInfo"></div>
                    </div>
                </div>
                
                <div class="buttons">
                    <button class="btn btn-primary" id="generateBtn">
                        🎌 Новая цитата
                    </button>
                    <button class="btn btn-secondary" id="copyBtn">
                        📋 Копировать
                    </button>
                    <button class="btn btn-reset" id="resetBtn">
                        🔄 Сбросить историю
                    </button>
                </div>
                
                <div class="hotkey-hint">
                    💡 Совет: Нажмите Пробел для быстрой генерации новой цитаты
                </div>
                
                <div class="history-section">
                    <h3 class="history-title">История цитат</h3>
                    <div class="history-list" id="historyList"></div>
                </div>
            </div>
        `;
        
        this.app.innerHTML = layout;
        
        // Ссылки на DOM элементы
        this.quoteDisplay = document.getElementById('quoteDisplay');
        this.quoteInfo = document.getElementById('quoteInfo');
        this.generateBtn = document.getElementById('generateBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.historyList = document.getElementById('historyList');
        this.totalQuotesElement = document.getElementById('totalQuotes');
        this.usedQuotesElement = document.getElementById('usedQuotes');
        this.remainingQuotesElement = document.getElementById('remainingQuotes');
        
        // История цитат
        this.history = [];
        
        this.updateStats();
    }
    
    bindEvents() {
        this.generateBtn.addEventListener('click', () => {
            this.generateRandomQuote();
        });
        
        this.copyBtn.addEventListener('click', () => {
            this.copyToClipboard();
        });
        
        this.resetBtn.addEventListener('click', () => {
            this.resetUsedQuotes();
        });
        
        // Добавляем обработчик клавиатуры
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.generateRandomQuote();
            }
        });
    }
    
    getAvailableQuotes() {
        return this.quotes.filter(quote => !this.usedQuotes.has(quote));
    }
    
    generateRandomQuote() {
        const availableQuotes = this.getAvailableQuotes();
        
        if (availableQuotes.length === 0) {
            this.showNotification('🎉 Все цитаты показаны! Сбрасываю историю...');
            setTimeout(() => {
                this.resetUsedQuotes();
                this.generateRandomQuote();
            }, 1500);
            return;
        }
        
        const randomIndex = Math.floor(Math.random() * availableQuotes.length);
        this.currentQuote = availableQuotes[randomIndex];
        
        // Добавляем в использованные
        this.usedQuotes.add(this.currentQuote);
        
        this.quoteDisplay.textContent = this.currentQuote;
        
        // Обновляем информацию о цитате
        const animeMatch = this.currentQuote.match(/\(([^)]+)\)/);
        const animeName = animeMatch ? animeMatch[1] : 'Неизвестное аниме';
        this.quoteInfo.textContent = `📺 ${animeName} | 🔢 ${this.usedQuotes.size}/${this.quotes.length}`;
        
        // Добавляем в историю
        this.addToHistory(this.currentQuote);
        
        // Обновляем статистику
        this.updateStats();
        
        // Анимация появления
        this.animateQuote();
    }
    
    updateStats() {
        this.totalQuotesElement.textContent = this.quotes.length;
        this.usedQuotesElement.textContent = this.usedQuotes.size;
        this.remainingQuotesElement.textContent = this.quotes.length - this.usedQuotes.size;
    }
    
    resetUsedQuotes() {
        this.usedQuotes.clear();
        this.history = [];
        this.updateStats();
        this.updateHistoryDisplay();
        this.quoteInfo.textContent = '';
        this.showNotification('✅ История цитат сброшена!');
    }
    
    animateQuote() {
        this.quoteDisplay.style.opacity = '0';
        this.quoteDisplay.style.transform = 'translateY(30px) scale(0.9)';
        
        setTimeout(() => {
            this.quoteDisplay.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            this.quoteDisplay.style.opacity = '1';
            this.quoteDisplay.style.transform = 'translateY(0) scale(1)';
        }, 100);
    }
    
    addToHistory(quote) {
        const timestamp = new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const animeMatch = quote.match(/\(([^)]+)\)/);
        const animeName = animeMatch ? animeMatch[1] : 'Неизвестное аниме';
        
        this.history.unshift({ 
            quote, 
            timestamp,
            anime: animeName,
            id: Date.now()
        });
        

        if (this.history.length > 10) {
            this.history.pop();
        }
        
        this.updateHistoryDisplay();
    }
    
    updateHistoryDisplay() {
        this.historyList.innerHTML = this.history
            .map(item => `
                <div class="history-item" data-id="${item.id}">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <span style="font-weight: 600; color: #ff6b6b;">⏰ ${item.timestamp}</span>
                        <span style="color: #4cc9f0; font-size: 0.9em;">📺 ${item.anime}</span>
                    </div>
                    <div>${item.quote}</div>
                </div>
            `)
            .join('');
    }
    
    copyToClipboard() {
        if (!this.currentQuote) return;
        
        navigator.clipboard.writeText(this.currentQuote)
            .then(() => {
                this.showNotification('✅ Цитата скопирована в буфер обмена!');
            })
            .catch(err => {
                console.error('Ошибка копирования: ', err);
                this.showNotification('❌ Ошибка при копировании');
            });
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: linear-gradient(135deg, #ff6b6b, #4cc9f0);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            font-weight: 600;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 400);
        }, 3000);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new QuoteGenerator();
    
   
    console.log(`
    🎌 Аниме Генератор Цитат
    ✨ Функции:
    - ${new QuoteGenerator().quotes.length} аниме цитат
    - Защита от повторений
    - Статистика использования
    - Анимированный фон в аниме-стиле
    - История просмотренных цитат
    - Копирование в буфер обмена
    - Автоматический сброс при показе всех цитат
    - Горячие клавиши (Space для новой цитаты)
    - Адаптивный дизайн
    `);
});