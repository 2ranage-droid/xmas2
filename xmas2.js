(function () {
    'use strict';

    if (window.ukr_seasons_lampa_loaded) return;
    window.ukr_seasons_lampa_loaded = true;

    // Встав сюди прямі посилання на свої 4 цілісні сезонні фони (без склеєних рамок та інших сезонів)
    // і за потреби посилання на різдвяну зірку (zirka.jpg) для анімації взимку.
    var CONFIG = {
        backgrounds: {
            winter: 'https://cdn.jsdelivr.net/gh/2ranage-droid/xmas2@main/winter.jpg',
            spring: 'https://cdn.jsdelivr.net/gh/2ranage-droid/xmas2@main/spring.jpg',
            summer: 'https://cdn.jsdelivr.net/gh/2ranage-droid/xmas2@main/summer.jpg',
            autumn: 'https://cdn.jsdelivr.net/gh/2ranage-droid/xmas2@main/autumn.jpg'
        },
        winterStarUrl: 'https://cdn.jsdelivr.net/gh/2ranage-droid/xmas2@main/zirka.png',
        bgOpacity: 0.38,
        particleCount: 50,
        starSizePx: 140
    };

    // Можна тимчасово вказати 'winter' | 'spring' | 'summer' | 'autumn' для перевірки або залишити '' для автовизначення за датою
    var FORCE_SEASON = '';

    function detectSeason(date) {
        if (FORCE_SEASON === 'winter' || FORCE_SEASON === 'spring' || FORCE_SEASON === 'summer' || FORCE_SEASON === 'autumn') {
            return FORCE_SEASON;
        }
        var m = date.getMonth() + 1;
        if (m === 12 || m === 1 || m === 2) return 'winter';
        if (m >= 3 && m <= 5) return 'spring';
        if (m >= 6 && m <= 8) return 'summer';
        return 'autumn';
    }

    function injectStyles() {
        var oldStyle = document.getElementById('ukr-seasons-lampa-style');
        if (oldStyle && oldStyle.parentNode) {
            oldStyle.parentNode.removeChild(oldStyle);
        }

        var css = [
            '#ukr-season-bg{',
                'position:fixed;top:0;left:0;right:0;bottom:0;',
                'width:100%;height:100%;',
                'background-position:center center;',
                'background-size:cover;',
                'background-repeat:no-repeat;',
                'pointer-events:none;',
                'z-index:1;',
                'opacity:' + CONFIG.bgOpacity + ';',
                'transition:opacity 0.5s ease;',
            '}',
            '#ukr-season-fx{',
                'position:fixed;top:0;left:0;right:0;bottom:0;',
                'width:100%;height:100%;',
                'pointer-events:none;',
                'z-index:2;',
            '}',
            '#ukr-winter-star-wrap{',
                'position:fixed;top:5%;right:5%;',
                'width:' + CONFIG.starSizePx + 'px;',
                'height:' + CONFIG.starSizePx + 'px;',
                'pointer-events:none;',
                'z-index:2;',
                'display:none;',
                'transform-origin:50% 50%;',
                'animation:ukrStarRotate 26s linear infinite;',
            '}',
            '#ukr-winter-star-img{',
                'width:100%;height:100%;',
                'object-fit:contain;',
                'transform-origin:50% 62%;',
                'animation:ukrStarRibbonSway 4.2s ease-in-out infinite;',
            '}',
            '@keyframes ukrStarRotate{',
                '0%{transform:rotate(0deg);}',
                '100%{transform:rotate(360deg);}',
            '}',
            '@keyframes ukrStarRibbonSway{',
                '0%,100%{transform:rotate(-3.5deg);}',
                '50%{transform:rotate(3.5deg);}',
            '}'
        ].join('');

        var style = document.createElement('style');
        style.id = 'ukr-seasons-lampa-style';
        style.type = 'text/css';
        style.appendChild(document.createTextNode(css));
        (document.head || document.documentElement).appendChild(style);
    }

    function createParticle(season, w, h, randomY) {
        var r = Math.random();
        var scale = r < 0.35 ? 0.65 : (r < 0.75 ? 1.0 : 1.4);

        if (season === 'winter') {
            var isCrystal = scale >= 1.0;
            return {
                x: Math.random() * w,
                y: randomY ? Math.random() * h : -14,
                size: isCrystal ? (5.5 + Math.random() * 4.2) * (scale === 1.4 ? 1.25 : 1.0) : (1.8 + Math.random() * 1.6),
                vy: (0.55 + Math.random() * 0.72) * (1.14 - scale * 0.12),
                vx: -0.25 + Math.random() * 0.5,
                phase: Math.random() * Math.PI * 2,
                phaseSpeed: 0.016 + Math.random() * 0.014,
                swayAmp: isCrystal ? (0.75 + Math.random() * 0.65) : (0.55 + Math.random() * 0.5),
                angle: Math.random() * Math.PI * 2,
                vAngle: isCrystal ? (-0.016 + Math.random() * 0.032) : 0,
                flipPhase: Math.random() * Math.PI * 2,
                flipSpeed: 0,
                isCrystal: isCrystal,
                color: 'rgba(245, 250, 255, ' + (isCrystal ? (0.58 + Math.random() * 0.32) : (0.42 + Math.random() * 0.42)).toFixed(2) + ')'
            };
        }

        if (season === 'spring') {
            var springPalette = [
                'rgba(255, 214, 226, 0.86)',
                'rgba(255, 244, 248, 0.90)',
                'rgba(248, 187, 208, 0.82)'
            ];
            return {
                x: Math.random() * w,
                y: randomY ? Math.random() * h : -16,
                size: (4.8 + Math.random() * 3.0) * scale,
                vy: (0.5 + Math.random() * 0.52) * (1.12 - scale * 0.12),
                vx: 0.16 + Math.random() * 0.42,
                phase: Math.random() * Math.PI * 2,
                phaseSpeed: 0.015 + Math.random() * 0.013,
                swayAmp: 0.85 + Math.random() * 0.65,
                angle: Math.random() * Math.PI * 2,
                vAngle: (-0.016 + Math.random() * 0.032),
                flipPhase: Math.random() * Math.PI * 2,
                flipSpeed: 0.026 + Math.random() * 0.024,
                color: springPalette[Math.floor(Math.random() * springPalette.length)]
            };
        }

        if (season === 'summer') {
            var summerPalette = [
                'rgba(214, 36, 68, 0.86)',
                'rgba(244, 98, 128, 0.82)',
                'rgba(178, 22, 52, 0.88)'
            ];
            return {
                x: Math.random() * w,
                y: randomY ? Math.random() * h : -16,
                size: (5.2 + Math.random() * 3.6) * scale,
                vy: (0.55 + Math.random() * 0.58) * (1.12 - scale * 0.12),
                vx: -0.3 + Math.random() * 0.6,
                phase: Math.random() * Math.PI * 2,
                phaseSpeed: 0.016 + Math.random() * 0.014,
                swayAmp: 0.9 + Math.random() * 0.7,
                angle: Math.random() * Math.PI * 2,
                vAngle: (-0.018 + Math.random() * 0.036),
                flipPhase: Math.random() * Math.PI * 2,
                flipSpeed: 0.03 + Math.random() * 0.026,
                color: summerPalette[Math.floor(Math.random() * summerPalette.length)]
            };
        }

        // autumn
        var autumnPalette = [
            'rgba(235, 112, 24, 0.88)',
            'rgba(245, 176, 26, 0.88)',
            'rgba(196, 52, 26, 0.86)',
            'rgba(218, 132, 32, 0.84)'
        ];
        return {
            x: Math.random() * w,
            y: randomY ? Math.random() * h : -20,
            size: (6.2 + Math.random() * 4.2) * scale,
            vy: (0.58 + Math.random() * 0.68) * (1.1 - scale * 0.1),
            vx: 0.18 + Math.random() * 0.5,
            phase: Math.random() * Math.PI * 2,
            phaseSpeed: 0.015 + Math.random() * 0.014,
            swayAmp: 0.95 + Math.random() * 0.75,
            angle: Math.random() * Math.PI * 2,
            vAngle: (-0.02 + Math.random() * 0.04),
            flipPhase: Math.random() * Math.PI * 2,
            flipSpeed: 0.028 + Math.random() * 0.028,
            color: autumnPalette[Math.floor(Math.random() * autumnPalette.length)]
        };
    }

    function drawLeaf(ctx, p, flipScale, shine) {
        ctx.save();
        ctx.scale(1, flipScale);

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.45, p.size * 0.85, p.size * 0.55, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.55, -p.size * 0.95, -p.size * 0.45, 0, -p.size);
        ctx.closePath();
        ctx.fill();

        if (Math.abs(flipScale) > 0.25) {
            ctx.strokeStyle = shine > 0 ? 'rgba(255, 245, 210, 0.28)' : 'rgba(60, 20, 5, 0.22)';
            ctx.lineWidth = Math.max(0.7, p.size * 0.08);
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.8);
            ctx.lineTo(0, p.size * 0.85);
            ctx.stroke();
        }

        ctx.restore();
    }

    function drawPetal(ctx, p, flipScale, shine) {
        ctx.save();
        ctx.scale(1, flipScale);

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.55, p.size * 0.75, p.size * 0.65, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.65, -p.size * 0.85, -p.size * 0.55, 0, -p.size);
        ctx.closePath();
        ctx.fill();

        if (shine > 0.35 && Math.abs(flipScale) > 0.3) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
            ctx.beginPath();
            ctx.ellipse(-p.size * 0.15, -p.size * 0.15, p.size * 0.22, p.size * 0.45, -0.3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    function drawSnowflake(ctx, p) {
        if (!p.isCrystal) {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
            return;
        }

        ctx.save();
        ctx.rotate(p.angle);
        ctx.strokeStyle = p.color;
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(0.9, p.size * 0.14);

        var r = p.size;
        var branchDist = r * 0.58;
        var branchLen = r * 0.32;

        for (var i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((Math.PI / 3) * i);

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -r);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, -branchDist);
            ctx.lineTo(branchLen * 0.75, -branchDist - branchLen * 0.65);
            ctx.moveTo(0, -branchDist);
            ctx.lineTo(-branchLen * 0.75, -branchDist - branchLen * 0.65);
            ctx.stroke();

            ctx.restore();
        }

        ctx.restore();
    }

    function drawParticle(ctx, season, p) {
        ctx.save();
        ctx.translate(p.x, p.y);

        if (season === 'winter') {
            drawSnowflake(ctx, p);
            ctx.restore();
            return;
        }

        ctx.rotate(p.angle);

        var rawCos = Math.cos(p.flipPhase);
        var sign = rawCos >= 0 ? 1 : -1;
        var flipScale = sign * (0.18 + Math.abs(rawCos) * 0.82);
        var shine = Math.sin(p.flipPhase);

        if (season === 'autumn') {
            drawLeaf(ctx, p, flipScale, shine);
        } else {
            drawPetal(ctx, p, flipScale, shine);
        }

        ctx.restore();
    }

    function start() {
        if (!document.body) return;

        injectStyles();

        var season = detectSeason(new Date());
        var bgUrl = CONFIG.backgrounds[season] || '';

        var bgEl = document.getElementById('ukr-season-bg');
        if (!bgEl) {
            bgEl = document.createElement('div');
            bgEl.id = 'ukr-season-bg';
            document.body.insertBefore(bgEl, document.body.firstChild);
        }

        if (bgUrl) {
            bgEl.style.backgroundImage = 'url("' + bgUrl + '")';
            bgEl.style.opacity = String(CONFIG.bgOpacity);
        } else {
            bgEl.style.backgroundImage = 'none';
            bgEl.style.opacity = '0';
        }

        var starWrap = document.getElementById('ukr-winter-star-wrap');
        var starImg = document.getElementById('ukr-winter-star-img');
        if (!starWrap) {
            starWrap = document.createElement('div');
            starWrap.id = 'ukr-winter-star-wrap';
            starImg = document.createElement('img');
            starImg.id = 'ukr-winter-star-img';
            starImg.alt = '';
            starWrap.appendChild(starImg);
            document.body.appendChild(starWrap);
        }

        if (season === 'winter' && CONFIG.winterStarUrl) {
            starImg.src = CONFIG.winterStarUrl;
            starWrap.style.display = 'block';
        } else {
            starWrap.style.display = 'none';
        }

        var canvas = document.getElementById('ukr-season-fx');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'ukr-season-fx';
            document.body.appendChild(canvas);
        }

        var ctx = canvas.getContext('2d');
        if (!ctx) return;

        function resize() {
            canvas.width = window.innerWidth || document.documentElement.clientWidth || 1280;
            canvas.height = window.innerHeight || document.documentElement.clientHeight || 720;
        }

        resize();
        window.addEventListener('resize', resize);

        var items = [];
        for (var i = 0; i < CONFIG.particleCount; i++) {
            items.push(createParticle(season, canvas.width, canvas.height, true));
        }

        var rafId = null;

        function loop() {
            if (!document.hidden) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                for (var i = 0; i < items.length; i++) {
                    var p = items[i];
                    p.phase += p.phaseSpeed;
                    p.flipPhase += p.flipSpeed;

                    var leafWave = Math.sin(p.phase) * p.swayAmp + Math.sin(p.phase * 0.5) * (p.swayAmp * 0.35);
                    var flutterBoost = 0;

                    if (season === 'winter') {
                        flutterBoost = -Math.abs(Math.cos(p.phase)) * 0.14;
                        p.x += p.vx + leafWave;
                        p.y += Math.max(0.22, p.vy + flutterBoost);
                        p.angle += p.vAngle + Math.cos(p.phase) * 0.006;
                    } else {
                        // Плавний зигзаг як у сніжинок/листочків + легке пригальмовування на розворотах дуги
                        var turnSlowdown = -Math.abs(Math.cos(p.phase)) * 0.14;
                        var flipFlutter = Math.sin(p.flipPhase * 2) * 0.06;
                        flutterBoost = turnSlowdown + flipFlutter;

                        p.x += p.vx + leafWave;
                        p.y += Math.max(0.22, p.vy + flutterBoost);
                        p.angle += p.vAngle + Math.cos(p.phase) * 0.005;
                    }

                    drawParticle(ctx, season, p);

                    if (p.y > canvas.height + 35 || p.x < -50 || p.x > canvas.width + 50) {
                        items[i] = createParticle(season, canvas.width, canvas.height, false);
                    }
                }
            }
            rafId = requestAnimationFrame(loop);
        }

        if (rafId) cancelAnimationFrame(rafId);
        loop();
    }

    if (window.appready) {
        start();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e && e.type === 'ready') start();
        });
    } else if (document.readyState === 'complete' || document.readyState === 'interactive') {
        start();
    } else {
        window.addEventListener('DOMContentLoaded', start);
    }
})();
    }
})();
