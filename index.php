<?php include 'header.php'; ?>

<style>
/* TIMELINE STYLES */
.timeline-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
    position: relative;
}

.timeline-header h2 {
    font-size: 2.5rem;
    color: var(--primary);
    margin-bottom: 15px;
    font-weight: 700;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, transparent, var(--accent), transparent);
    transform: translateX(-50%);
}

.timeline-item {
    position: relative;
    margin-bottom: 60px;
    display: flex;
    align-items: center;
}

.timeline-item:nth-child(odd) {
    flex-direction: row-reverse;
}

.timeline-dot {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 20px;
    background: var(--accent);
    border: 4px solid white;
    border-radius: 50%;
    box-shadow: 0 0 0 4px rgba(231, 76, 60, 0.2);
    z-index: 10;
}

.timeline-content {
    width: 45%;
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.timeline-year {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    background: var(--primary);
    color: white;
    padding: 8px 20px;
    border-radius: 25px;
    font-weight: 600;
    font-size: 1.1rem;
    top: -30px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.timeline-content:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.timeline-content h3 {
    color: var(--primary);
    margin-bottom: 15px;
    font-size: 1.4rem;
    font-weight: 600;
}

.timeline-images {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-top: 20px;
}

.timeline-images img {
    width: 100%;
    height: 150px;
    object-fit: cover;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
}

.timeline-images img:hover {
    transform: scale(1.05);
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
}

.timeline-item { animation: fadeInUp 0.8s ease-out; }
.timeline-item:nth-child(1) { animation-delay: 0.2s; }
.timeline-item:nth-child(2) { animation-delay: 0.4s; }
.timeline-item:nth-child(3) { animation-delay: 0.6s; }
.timeline-item:nth-child(4) { animation-delay: 0.8s; }
</style>

<!-- HERO SECTION -->
<header class="hero">
    <h1>Evoluția Proiectelor Noastre</h1>
    <p>4 ani de construcții de calitate în Ilfov și București. Iată cele mai importante proiecte finalizate.</p>
    <a href="preturi.php" class="btn-hero">Vezi Prețuri Manoperă 2025</a>
</header>

<!-- TIMELINE SECTION -->
<div class="timeline-container">
    <div class="timeline-header">
        <h2>Cronologia Construcțiilor</h2>
        <p>De la fundații la case la cheie - fiecare proiect este o poveste de succes.</p>
    </div>
    
    <div class="timeline">
        <!-- 2024 -->
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-year">2024</div>
            <div class="timeline-content">
                <h3>Proiecte Rezidențiale Ilfov</h3>
                <p>5 case la roșu finalizate în Otopeni și Tunari. Structuri moderne cu fundații deep și finisaje premium.</p>
                <div class="timeline-images">
                    <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400" alt="Casă Otopeni">
                    <img src="https://images.unsplash.com/photo-1600585154340-be61611a28a8?w=400" alt="Casă Tunari">
                </div>
            </div>
        </div>
        
        <!-- 2023 -->
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-year">2023</div>
            <div class="timeline-content">
                <h3>Structuri Beton București</h3>
                <p>3 proiecte comerciale cu structuri complexe. Plăci beton armat și stâlpi de 25m înălțime.</p>
                <div class="timeline-images">
                    <img src="https://images.unsplash.com/photo-1541888946145-81ea9e6f5a0a?w=400" alt="Structură beton">
                    <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400" alt="Plăci beton">
                </div>
            </div>
        </div>
        
        <!-- 2022 -->
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-year">2022</div>
            <div class="timeline-content">
                <h3>Fundații și Garduri</h3>
                <p>Over 20 de garduri și fundații rezidențiale. Zidărie cărămidă și BCA cu armare optimizată.</p>
                <div class="timeline-images">
                    <img src="https://images.unsplash.com/photo-1580670643414-2e5a8c6f4b1c?w=400" alt="Garduri">
                    <img src="https://images.unsplash.com/photo-1541185933-ef5d8ed0c19c?w=400" alt="Fundații">
                </div>
            </div>
        </div>
        
        <!-- 2021 -->
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-year">2021</div>
            <div class="timeline-content">
                <h3>Primele Lucrări</h3>
                <p>Începutul călătoriei noastre cu 10 proiecte mici și reparații. Construirea echipei și experienței.</p>
                <div class="timeline-images">
                    <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400" alt="Prima lucrare">
                    <img src="https://images.unsplash.com/photo-1467987506659-1c46c8be4f5d?w=400" alt="Echipă">
                </div>
            </div>
        </div>
    </div>
</div>
