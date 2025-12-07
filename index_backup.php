<!DOCTYPE html>
<html lang="ro">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Construcții Case Ilfov - Structuri & Case la Roșu</title>
    <meta name="description" content="Echipă construcții Ilfov. Executăm case la roșu, structuri beton, fundații și garduri. Prețuri manoperă 2025 corecte.">
    <style>
        /* CHOWHOUND INSPIRED DESIGN */
        :root {
            --primary: #e74c3c; /* Red accent like Chowhound */
            --secondary: #2c3e50; /* Dark blue-gray */
            --dark: #1a1a1a;     /* Almost black */
            --light: #ffffff;    /* White */
            --gray-light: #f8f9fa; /* Very light gray */
            --gray-medium: #6c757d; /* Medium gray */
            --accent: #28a745;   /* Green accent */
        }
        
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        
        body { background-color: var(--light); color: var(--dark); line-height: 1.6; }
        
        /* NAVBAR - CHOWHOUND STYLE */
        nav { background: var(--dark); padding: 20px 5%; display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid var(--primary); }
        .logo { font-size: 28px; font-weight: 900; color: var(--light); text-decoration: none; font-family: 'Arial Black', sans-serif; }
        .logo span { color: var(--primary); }
        .nav-links { display: flex; align-items: center; gap: 30px; }
        .nav-links a { text-decoration: none; color: var(--light); font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; transition: color 0.3s; }
        .nav-links a:hover { color: var(--primary); }
        .btn-call { background: var(--primary); color: white !important; padding: 12px 24px; border-radius: 4px; font-weight: 700; transition: all 0.3s; }
        .btn-call:hover { background: #c0392b; transform: translateY(-1px); }
        
        /* HERO SECTION - CHOWHOUND INSPIRED */
        header { 
            background: linear-gradient(135deg, rgba(26, 26, 26, 0.9), rgba(44, 62, 80, 0.85)), url('https://images.unsplash.com/photo-1628624747186-a941c725611b?q=80&w=2070');
            background-size: cover; background-position: center; color: white; padding: 120px 5%; text-align: center; min-height: 70vh; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative;
        }
        header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, rgba(231, 76, 60, 0.1), rgba(40, 167, 69, 0.1));
            pointer-events: none;
        }
        header h1 { font-size: 4rem; line-height: 1.1; margin-bottom: 25px; font-weight: 900; text-transform: uppercase; letter-spacing: -2px; position: relative; z-index: 1; }
        header p { font-size: 1.3rem; margin-bottom: 35px; max-width: 700px; color: var(--gray-light); font-weight: 400; position: relative; z-index: 1; }
        .btn-hero { display: inline-block; background: var(--primary); color: white; padding: 18px 35px; text-decoration: none; font-weight: 700; border-radius: 4px; font-size: 1.1rem; transition: all 0.3s; text-transform: uppercase; letter-spacing: 1px; position: relative; z-index: 1; }
        .btn-hero:hover { background: #c0392b; transform: translateY(-3px); box-shadow: 0 10px 25px rgba(231, 76, 60, 0.3); }

        /* SERVICII */
        .section { padding: 80px 5%; }
        .section-title { text-align: center; margin-bottom: 50px; }
        .section-title h2 { font-size: 2.5rem; color: var(--dark); margin-bottom: 10px; }
        
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .card { background: white; padding: 40px; border-radius: 12px; border: 1px solid #e2e8f0; transition: 0.3s; }
        .card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); border-color: var(--primary); }
        .card h3 { font-size: 1.5rem; margin-bottom: 15px; color: var(--dark); }
        .card ul { list-style: none; margin-top: 20px; }
        .card ul li { margin-bottom: 10px; padding-left: 25px; position: relative; }
        .card ul li::before { content: "✓"; color: var(--primary); font-weight: bold; position: absolute; left: 0; }

        /* PRETURI */
        .price-table { width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .price-table th { background: var(--dark); color: white; padding: 15px; text-align: left; }
        .price-table td { padding: 15px; border-bottom: 1px solid #e2e8f0; }
        .price-tag { font-weight: bold; color: var(--primary); font-size: 1.1rem; }

        /* CONTACT */
        .contact-box { background: var(--dark); color: white; padding: 50px; border-radius: 20px; text-align: center; }
        .contact-box h2 { margin-bottom: 20px; }
        .phone-big { font-size: 2.5rem; font-weight: bold; color: var(--primary); display: block; margin: 20px 0; text-decoration: none; }

        /* MOBILE */
        @media (max-width: 768px) {
            header h1 { font-size: 2.5rem; }
            nav { flex-direction: column; gap: 15px; }
            .nav-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 15px; margin: 0; }
            .nav-links a { margin: 0; }
        }
    </style>
</head>
<body>

    <!-- MENIU -->
    <nav>
        <a href="#" class="logo">CONSTRUCT<span>ILFOV</span></a>
        <div class="nav-links">
            <a href="#servicii">Servicii</a>
            <a href="#preturi">Prețuri</a>
            <a href="#zone">Zone</a>
            <a href="tel:0700000000" class="btn-call">Suna Acum</a>
        </div>
    </nav>

    <?php include 'header.php'; ?>

    <!-- HERO SECTION -->
    <header class="hero">
        <h1>Construcții Profesionale în Ilfov și București</h1>
        <p>Echipă specializată în case la roșu, structuri beton și fundații. Calitate garantată și prețuri transparente.</p>
        <a href="preturi.php" class="btn-hero">Vezi Prețuri Manoperă 2025</a>
    </header>

    <!-- SERVICII PRINCIPALE -->
    <div class="section">
        <div class="section-title">
            <h2>Servicii de Construcții</h2>
            <p>Ne-am specializat pe partea structurală a construcțiilor - fundații, structuri de rezistență și case la roșu.</p>
        </div>
        
        <div class="services-grid">
            <div class="card">
                <h3>🏠 Case la Roșu</h3>
                <p>Construcții complete de la fundație la acoperiș. Manoperă profesională și materiale de calitate.</p>
                <ul>
                    <li>Fundații și plăci beton</li>
                    <li>Armare conform proiect</li>
                    <li>Zidărie cărămidă/BCA</li>
                    <li>Structură acoperiș</li>
                </ul>
                <a href="preturi.php" class="btn-hero">Detalii Prețuri</a>
            </div>
            
            <div class="card">
                <h3>🏗️ Structuri Beton</h3>
                <p>Elemente de beton armat pentru orice tip de construcție. Cofraje profesionale și vibrare mecanizată.</p>
                <ul>
                    <li>Fundații și plăci</li>
                    <li>Stâlpi și grinzi</li>
                    <li>Cofraje profesionale</li>
                    <li>Vibrare beton</li>
                </ul>
                <a href="preturi.php" class="btn-hero">Detalii Prețuri</a>
            </div>
            
            <div class="card">
                <h3>🔑 Case la Cheie</h3>
                <p>Pachet complet de la proiect la predarea cheilor. Finisaje moderne și instalații de calitate.</p>
                <ul>
                    <li>Instalații sanitare & termice</li>
                    <li>Electrice și curent slab</li>
                    <li>Finisaje interioare</li>
                    <li>Termosistem exterior</li>
                </ul>
                <a href="preturi.php" class="btn-hero">Detalii Prețuri</a>
            </div>
        </div>
    </div>

    <!-- DE CE NOI -->
    <div class="section" style="background: var(--gray-light);">
        <div class="section-title">
            <h2>De ce să ne alegeți?</h2>
            <p>15 ani experiență în construcții rezidențiale și comerciale în Ilfov și București.</p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; max-width: 1000px; margin: 0 auto;">
            <div style="background: white; padding: 30px; border-radius: 8px; text-align: center; border-left: 4px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 15px; font-size: 1.2rem;">⭐ Experiență</h4>
                <p style="font-size: 14px; margin: 0;">Peste 15 ani în construcții, sute de proiecte finalizate</p>
            </div>
            <div style="background: white; padding: 30px; border-radius: 8px; text-align: center; border-left: 4px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 15px; font-size: 1.2rem;">📋 Autorizații</h4>
                <p style="font-size: 14px; margin: 0;">Toate autorizațiile necesare, respectăm normele în vigoare</p>
            </div>
            <div style="background: white; padding: 30px; border-radius: 8px; text-align: center; border-left: 4px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 15px; font-size: 1.2rem;">🏆 Calitate</h4>
                <p style="font-size: 14px; margin: 0;">Materiale premium, manoperă atentă, finisaje perfecte</p>
            </div>
            <div style="background: white; padding: 30px; border-radius: 8px; text-align: center; border-left: 4px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 15px; font-size: 1.2rem;">⏰ Timp</h4>
                <p style="font-size: 14px; margin: 0;">Respectăm termenele, finalizăm la timp proiectele</p>
            </div>
        </div>
    </div>

    <!-- ZONE DESERVITE -->
    <div class="section">
        <div class="section-title">
            <h2>Zone Deservite</h2>
            <p>Acoperim tot județul Ilfov și zonele limitrofe Bucureștiului.</p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; max-width: 800px; margin: 0 auto;">
            <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; border: 2px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 10px;">📍 Ilfov Nord</h4>
                <p style="font-size: 14px; margin: 0;">Otopeni, Tunari, Corbeanca, Grădiștea</p>
            </div>
            <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; border: 2px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 10px;">📍 Ilfov Sud</h4>
                <p style="font-size: 14px; margin: 0;">Berceni, Domnești, Bragadiru, Măgurele</p>
            </div>
            <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; border: 2px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 10px;">📍 Ilfov Vest</h4>
                <p style="font-size: 14px; margin: 0;">Chiajna, Roșu, Ciorogârla, 1 Decembrie</p>
            </div>
            <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; border: 2px solid var(--accent);">
                <h4 style="color: var(--primary); margin-bottom: 10px;">📍 București</h4>
                <p style="font-size: 14px; margin: 0;">Sector 1-6, zone limitrofe</p>
            </div>
        </div>
    </div>

    <!-- CONTACT CTA -->
    <div class="section">
        <div style="background: var(--primary); color: white; padding: 50px; border-radius: 12px; text-align: center;">
            <h2 style="margin-bottom: 20px; font-size: 2rem;">Ai proiectul gata?</h2>
            <p style="margin-bottom: 30px; font-size: 1.1rem; max-width: 600px; margin-left: auto; margin-right: auto;">Oferim consultanță gratuită și vizionare de șantier. Prețuri corecte și execuție la timp.</p>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <a href="tel:0700000000" style="background: var(--accent); color: white; padding: 15px 30px; text-decoration: none; font-weight: 600; border-radius: 5px; font-size: 1.1rem; transition: all 0.3s;">📞 Sună Acum</a>
                <a href="preturi.php" style="background: transparent; color: white; padding: 15px 30px; text-decoration: none; font-weight: 600; border: 2px solid white; border-radius: 5px; font-size: 1.1rem; transition: all 0.3s;">📋 Vezi Prețuri</a>
            </div>
        </div>
    </div>

    <?php include 'footer.php'; ?>

    <footer style="background: #0f172a; color: #64748b; text-align: center; padding: 20px;">
        <p>&copy; 2025 Constructii Ilfov. Toate drepturile rezervate.</p>
    </footer>

</body>
</html>