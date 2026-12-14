// 1. Base de datos de Servicios Veterinarios
        const servicesData = [
            {
                id: 'consulta',
                icon: '🩺',
                title: 'Consulta General',
                shortDesc: 'Revisión completa de nariz a colita con enfoque libre de miedo y premios incluidos.',
                price: '$450 MXN',
                details: 'Incluye examen físico integral, control de peso, revisión de oídos, ojos, auscultación cardiopulmonar y asesoría preventiva personalizada.'
            },
            {
                id: 'vacunas',
                icon: '💉',
                title: 'Vacunación y Desparasitación',
                shortDesc: 'Esquemas personalizados para cachorros, gatitos y refuerzos anuales.',
                price: 'Desde $380 MXN',
                details: 'Utilizamos vacunas de alta gama con cadena de frío certificada y desparasitantes internos/externos de amplio espectro.'
            },
            {
                id: 'estetica',
                icon: '🛁',
                title: 'Estética y Spa Relajante',
                shortDesc: 'Baños dermatológicos, corte de raza, limpieza de oídos y corte de uñas sin jaulas.',
                price: 'Desde $400 MXN',
                details: 'Secado silencioso, shampoos hipoalergénicos de avena y manzanilla, y aromaterapia suave para que salgan felices y oliendo delicioso.'
            },
            {
                id: 'cirugia',
                icon: '🩻',
                title: 'Cirugía y Rayos X Digital',
                shortDesc: 'Quirófano equipado con anestesia inhalada y monitoreo multiparámetro.',
                price: 'Previa valoración',
                details: 'Esterilizaciones seguras, cirugías de tejidos blandos, ultrasonido y radiología digital con resultados inmediatos.'
            },
            {
                id: 'dental',
                icon: '🦷',
                title: 'Odontología Veterinaria',
                shortDesc: 'Profilaxis dental con ultrasonido para prevenir sarro y mal aliento.',
                price: '$1,200 MXN',
                details: 'Limpieza profunda, pulido de esmalte y revisión de encías para alargar la salud cardíaca y renal de tu mascota.'
            },
            {
                id: 'nutricion',
                icon: '🥗',
                title: 'Nutrición Clínica',
                shortDesc: 'Planes alimenticios para alergias, control de peso o etapas senior.',
                price: '$400 MXN',
                details: 'Diseño de dietas balanceadas (croqueta premium, dieta húmeda o natural supervisada) adaptadas a su metabolismo.'
            }
        ];

        // 2. Diálogos de Sasha por Sección (Scroll Tracking)
        const sashaSectionDialogues = {
            inicio: {
                mood: '🐾',
                text: '¡Guau! ¡Bienvenido a Huellitas & Amor! Soy Sasha. Baja conmigo para conocer nuestra clínica o haz clic en mí para darte cariño.'
            },
            servicios: {
                mood: '🩺',
                text: '¡Mira nuestros servicios! Mi favorito es el Spa porque siempre me dan un premio de salmón al terminar. ¡Haz clic en una tarjeta!'
            },
            equipo: {
                mood: '👩‍⚕️',
                text: '¡Ellos son mis humanos favoritos! La Dra. Valeria y todo el equipo tienen las manos más suaves del mundo.'
            },
            tips: {
                mood: '💡',
                text: '¡Hora de aprender! Presiona el botón "Otro Tip de Sasha" para compartirte mis mejores secretos de salud peluda.'
            },
            preguntas: {
                mood: '💬',
                text: '¡Este es mi consultorio favorito! Escríbeme cualquier duda como "¿Mi perro puede tomar café?" y te respondo al instante.'
            },
            agendar: {
                mood: '📅',
                text: '¿Listo para visitarnos? Llena este formulario rápido y te esperaré moviendo la cola en recepción.'
            }
        };

        // 3. Tips y Curiosidades Aleatorias de Sasha
        const sashaTips = [
            {
                title: '¿Sabías que los perros sudan por las almohadillas?',
                content: 'En días calurosos, evita pasear a tu peludo sobre el asfalto caliente al mediodía. ¡Haz la prueba de los 5 segundos con el dorso de tu mano en el suelo!'
            },
            {
                title: 'El ronroneo de los gatos también es curativo',
                content: 'Los gatitos ronronean a una frecuencia de 25 a 150 Hz, lo que ayuda a reducir su estrés e incluso favorece la regeneración de tejidos.'
            },
            {
                title: '¡Cuidado con el chocolate y las uvas!',
                content: 'Aunque te pongamos ojitos tiernos, el chocolate, las uvas, la cebolla y el xilitol son tóxicos para nosotros. ¡Mejor danos premios veterinarios!'
            },
            {
                title: 'Cepillar sus dientes alarga su vida',
                content: 'Cepillar los dientes de tu perro o gato al menos 3 veces por semana previene infecciones que pueden afectar su corazón y riñones.'
            },
            {
                title: 'Enriquecimiento ambiental diario',
                content: '15 minutos de juegos de olfato (esconder premios en una toalla) cansan mentalmente a un perro tanto como una caminata de 45 minutos.'
            }
        ];

        const sashaClickPhrases = [
            '¡Guau, guau! ¡Eso se siente genial, sigue así! 💛',
            '¡Jiji! ¡Me haces cosquillas detrás de las orejas! 🐶✨',
            '¿Sabías que mover la cola hacia la derecha significa pura felicidad? ¡Mira la mía!',
            '¡Choca esas cinco patitas! 🐾 Gracias por visitar Huellitas & Amor.',
            '¡Woof! Recuerda mantener siempre agua fresca en el platito de tu peludo 💧'
        ];

        let currentTipIndex = 0;
        let currentSection = 'inicio';
        let isSashaMinimized = false;

        // Renderizar tarjetas de servicios
        function renderServices() {
            const grid = document.getElementById('services-grid');
            if (!grid) return;
            grid.innerHTML = servicesData.map(service => `
                <div onclick="openServiceModal('${service.id}')" 
                     class="service-card cursor-pointer bg-cream rounded-3xl p-7 border-2 border-sage-light hover:border-coral/50 flex flex-col justify-between group">
                    <div>
                        <div class="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform">
                            ${service.icon}
                        </div>
                        <h3 class="text-xl font-display font-bold text-charcoal mb-2 group-hover:text-coral transition-colors">
                            ${service.title}
                        </h3>
                        <p class="text-warmgray text-sm leading-relaxed mb-4">
                            ${service.shortDesc}
                        </p>
                    </div>
                    <div class="pt-4 border-t border-sage-light flex items-center justify-between">
                        <span class="font-bold text-sm text-sage-dark bg-sage-light px-3 py-1 rounded-full">
                            ${service.price}
                        </span>
                        <span class="text-coral font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Ver detalles <i class="fa-solid fa-arrow-right text-xs"></i>
                        </span>
                    </div>
                </div>
            `).join('');
        }

        // Interacción al hacer clic/acariciar a Sasha
        function petSasha() {
            const avatar = document.getElementById('sasha-avatar-container');
            const svg = document.getElementById('sasha-svg');
            const textEl = document.getElementById('sasha-text');
            const badgeEl = document.getElementById('sasha-mood-badge');

            // Si estaba minimizada, restaurarla
            if (isSashaMinimized) {
                toggleSashaMinimize();
            }

            // Animación de ladrido y cola rápida
            avatar.classList.remove('sasha-barking');
            void avatar.offsetWidth; // Reflow para reiniciar animación
            avatar.classList.add('sasha-barking');
            svg.classList.add('sasha-happy');

            // Cambiar frase aleatoria
            const randomPhrase = sashaClickPhrases[Math.floor(Math.random() * sashaClickPhrases.length)];
            textEl.textContent = randomPhrase;
            badgeEl.textContent = '💖';

            // Generar corazones flotantes
            createFloatingHearts(avatar);

            setTimeout(() => {
                svg.classList.remove('sasha-happy');
            }, 2500);
        }

        function createFloatingHearts(container) {
            const emojis = ['❤️', '🐾', '💛', '✨'];
            for (let i = 0; i < 4; i++) {
                const heart = document.createElement('span');
                heart.className = 'floating-heart';
                heart.textContent = emojis[i % emojis.length];
                heart.style.left = (20 + Math.random() * 60) + 'px';
                heart.style.top = (10 + Math.random() * 30) + 'px';
                container.appendChild(heart);
                setTimeout(() => heart.remove(), 1200);
            }
        }

        // Minimizar / Restaurar a Sasha
        function toggleSashaMinimize() {
            const widget = document.getElementById('sasha-widget');
            const minBtn = document.getElementById('sasha-minimized-btn');
            isSashaMinimized = !isSashaMinimized;

            if (isSashaMinimized) {
                widget.classList.add('hidden');
                minBtn.classList.remove('hidden');
            } else {
                widget.classList.remove('hidden');
                minBtn.classList.add('hidden');
            }
        }

        // Seguir el Scroll y cambiar diálogo según la sección visible
        function setupScrollObserver() {
            const sections = document.querySelectorAll('[data-sasha-section]');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const sectionKey = entry.target.getAttribute('data-sasha-section');
                        if (sectionKey && sectionKey !== currentSection && sashaSectionDialogues[sectionKey]) {
                            currentSection = sectionKey;
                            updateSashaDialogue(sashaSectionDialogues[sectionKey]);
                        }
                    }
                });
            }, { threshold: 0.35 });

            sections.forEach(sec => observer.observe(sec));
        }

        function updateSashaDialogue(dialogueObj) {
            const bubble = document.getElementById('sasha-bubble');
            const textEl = document.getElementById('sasha-text');
            const badgeEl = document.getElementById('sasha-mood-badge');

            bubble.style.transform = 'scale(0.95)';
            setTimeout(() => {
                textEl.textContent = dialogueObj.text;
                badgeEl.textContent = dialogueObj.mood;
                bubble.style.transform = 'scale(1)';
            }, 150);
        }

        // Cambiar tip de Sasha
        function nextSashaTip() {
            currentTipIndex = (currentTipIndex + 1) % sashaTips.length;
            const tip = sashaTips[currentTipIndex];
            document.getElementById('tip-title').textContent = tip.title;
            document.getElementById('tip-content').textContent = tip.content;
            petSasha();
        }

        // Modales de Información y Urgencias
        function openServiceModal(serviceId) {
            const service = servicesData.find(s => s.id === serviceId);
            if (!service) return;
            document.getElementById('modal-icon').textContent = service.icon;
            document.getElementById('modal-title').textContent = service.title;
            document.getElementById('modal-desc').textContent = service.details;
            document.getElementById('modal-extra').textContent = `Inversión estimada: ${service.price} • Incluye seguimiento vía WhatsApp.`;
            document.getElementById('info-modal').classList.remove('hidden');
        }

        function triggerEmergencyModal() {
            document.getElementById('modal-icon').textContent = '🚨';
            document.getElementById('modal-title').textContent = 'Urgencias Veterinarias 24/7';
            document.getElementById('modal-desc').textContent = 'Si tu mascota sufrió un accidente, intoxicación o presenta dificultad para respirar, acude de inmediato o llámanos para preparar el área de choque.';
            document.getElementById('modal-extra').textContent = '📞 Línea directa Urgencias: (55) 9876-5432 • Av. Paseo de los Parques #412';
            document.getElementById('info-modal').classList.remove('hidden');
        }

        function closeInfoModal() {
            document.getElementById('info-modal').classList.add('hidden');
        }

        // Formulario de Cita
        function setupAppointmentForm() {
            const form = document.getElementById('appointment-form');
            const dateInput = document.getElementById('appointmentDate');
            
            // Establecer fecha mínima hoy
            const today = new Date().toISOString().split('T')[0];
            if (dateInput) {
                dateInput.min = today;
                dateInput.value = today;
            }

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const petName = document.getElementById('petName').value;
                const ownerName = document.getElementById('ownerName').value;
                const service = document.getElementById('serviceSelect').value;
                const date = document.getElementById('appointmentDate').value;
                const time = document.getElementById('appointmentTime').value;
                const petType = document.querySelector('input[name="petType"]:checked').value;

                // Ocultar form y mostrar celebración
                form.classList.add('hidden');
                const successBox = document.getElementById('appointment-success');
                successBox.classList.remove('hidden');

                document.getElementById('confirmation-details').innerHTML = `
                    ¡Guau, <strong>${ownerName}</strong>! Ya reservamos la cita de <strong>${petName}</strong> (${petType}) para <strong>${service}</strong> el día <strong>${date}</strong> a las <strong>${time}</strong>.
                `;

                // Sasha celebra
                updateSashaDialogue({
                    mood: '🎉',
                    text: `¡Yuju! ¡Qué emoción conocer a ${petName} el ${date}! Ya le estoy guardando un premio delicioso.`
                });
                petSasha();
            });
        }

        function resetAppointmentForm() {
            document.getElementById('appointment-form').reset();
            document.getElementById('appointment-form').classList.remove('hidden');
            document.getElementById('appointment-success').classList.add('hidden');
        }

        // ==========================================
        // CONSULTORIO INTERACTIVO: PREGÚNTALE A SASHA
        // ==========================================
        const sashaKnowledgeBase = [
            {
                keywords: ['cafe', 'café', 'cafeina', 'cafeína', 'te ', 'té ', 'espresso', 'capuchino'],
                answer: '¡Nooo, ni una gotita! ☕🚫 El café contiene cafeína (una metilxantina), que es tóxica para perros y gatos. Puede acelerar muchísimo su corazón, causar nerviosismo, temblores, vómitos e incluso convulsiones. Si tu peludo probó café por accidente, ¡llama de inmediato a nuestros veterinarios!',
                alertVet: true
            },
            {
                keywords: ['chocolate', 'cacao', 'nutella', 'brownie'],
                answer: '¡Peligro peludo! 🍫🚫 El chocolate contiene teobromina y cafeína, sustancias que los perros y gatos no pueden metabolizar bien. Mientras más oscuro sea el chocolate, más peligroso es. Si comió chocolate, acude pronto a revisión médica.',
                alertVet: true
            },
            {
                keywords: ['uva', 'uvas', 'pasa', 'pasas'],
                answer: '¡Mucho cuidado! 🍇🚫 Tanto las uvas frescas como las pasas son altamente tóxicas para los perros y pueden provocar daño renal grave, incluso en cantidades pequeñas. Mejor prémialo con trocitos de manzana sin semillas.',
                alertVet: true
            },
            {
                keywords: ['cebolla', 'ajo', 'puerro'],
                answer: '¡Mejor evitarlos! 🧅🚫 La cebolla, el ajo y el cebollín (crudos, cocidos o en polvo) dañan los glóbulos rojos de perros y gatos, pudiendo causar anemia.',
                alertVet: true
            },
            {
                keywords: ['leche', 'lactosa', 'queso', 'yogur', 'yogurt'],
                answer: '¡Guau! Aunque en las caricaturas los gatitos toman leche, la mayoría de los perros y gatos adultos son intolerantes a la lactosa 🥛. La leche de vaca puede causarles diarrea y dolor de pancita. ¡Nada mejor que agua fresca y limpia!',
                alertVet: false
            },
            {
                keywords: ['fruta', 'frutas', 'manzana', 'platano', 'plátano', 'sandia', 'sandía', 'fresa', 'zanahoria'],
                answer: '¡Yumi! 🍎🥕 Muchas frutas y verduras son premios saludables: manzana (sin semillas), plátano, sandía sin semillas, fresas, arándanos y zanahoria. Siempre en trocitos pequeños y con moderación (máximo 10% de su dieta diaria).',
                alertVet: false
            },
            {
                keywords: ['baño', 'bañar', 'banar', 'shampoo', 'champú', 'limpiar'],
                answer: '¡A mí me encanta el spa! 🛁 Por lo general, se recomienda bañar a un perrito cada 3 a 4 semanas con shampoo especial para mascotas (nunca shampoo humano, porque irrita su piel). Si tiene alergias, la Dra. Valeria puede indicarte baños medicados.',
                alertVet: false
            },
            {
                keywords: ['vacuna', 'vacunas', 'desparasitar', 'desparasitación', 'cachorro'],
                answer: '¡Las vacunas son nuestro escudo protector! 💉🛡️ Los cachorros y gatitos comienzan su esquema entre las 6 y 8 semanas de vida, y de adultos necesitan refuerzos anuales y desparasitación cada 3 meses.',
                alertVet: false
            },
            {
                keywords: ['hueso', 'huesos', 'pollo'],
                answer: '¡Ojo con los huesos cocidos! 🦴⚠️ Los huesos de pollo, res o cerdo cocidos se astillan fácilmente y pueden lastimar su garganta o estómago. Mejor usa mordederas dentales seguras recomendadas por el veterinario.',
                alertVet: false
            },
            {
                keywords: ['vomito', 'vómito', 'diarrea', 'decaimiento', 'no come', 'sangre', 'enfermo', 'fiebre'],
                answer: '¡Oh no! 🩺💛 Si tu mascota presenta vómitos persistentes, diarrea, decaimiento o dejó de comer por más de 24 horas, es muy importante que la revise un veterinario pronto para darle el tratamiento adecuado.',
                alertVet: true
            }
        ];

        function normalizeText(text) {
            return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        }

        function getSashaResponse(question) {
            const cleanQ = normalizeText(question);
            for (const item of sashaKnowledgeBase) {
                if (item.keywords.some(kw => cleanQ.includes(normalizeText(kw)))) {
                    return item;
                }
            }
            return {
                answer: `¡Guau! Qué buena pregunta sobre "${question}" 🐾. Cada peludito es único según su edad, raza y salud. Para darte una respuesta 100% segura y personalizada, te recomiendo consultarlo directamente con la Dra. Valeria o el Dr. Mateo en consulta.`,
                alertVet: true
            };
        }

        function appendChatMessage(sender, text, showBookingLink = false) {
            const chatBox = document.getElementById('sasha-chat-box');
            if (!chatBox) return;

            const wrapper = document.createElement('div');
            if (sender === 'user') {
                wrapper.className = 'flex items-start justify-end gap-3';
                wrapper.innerHTML = `
                    <div class="bg-coral text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] text-sm font-semibold shadow-sm">
                        ${text}
                    </div>
                    <div class="w-9 h-9 rounded-full bg-sage text-white flex-shrink-0 flex items-center justify-center text-sm font-bold">
                        Tú
                    </div>
                `;
            } else {
                wrapper.className = 'flex items-start gap-3';
                const extraBtn = showBookingLink 
                    ? `<div class="mt-2.5 pt-2 border-t border-sage/30">
                         <a href="#agendar" class="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral-dark hover:underline">
                            <i class="fa-regular fa-calendar-check"></i> Agendar valoración con nuestros veterinarios →
                         </a>
                       </div>` 
                    : '';

                wrapper.innerHTML = `
                    <div class="w-10 h-10 rounded-full bg-coral-light flex-shrink-0 flex items-center justify-center text-xl border border-coral/30">
                        🐶
                    </div>
                    <div class="bg-sage-light/70 text-charcoal rounded-2xl rounded-tl-none px-4 py-3 max-w-[85%] text-sm leading-relaxed shadow-sm">
                        <span class="font-display font-bold text-sage-dark block text-xs mb-0.5">Sasha responde:</span>
                        <p>${text}</p>
                        ${extraBtn}
                    </div>
                `;
            }

            chatBox.appendChild(wrapper);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        function handleSashaQuestion(questionText) {
            const trimmed = questionText.trim();
            if (!trimmed) return;

            // Mostrar pregunta del usuario
            appendChatMessage('user', trimmed);

            // Animar a Sasha flotante
            petSasha();
            updateSashaDialogue({
                mood: '🤔',
                text: '¡Déjame olfatear mi enciclopedia veterinaria para responderte!'
            });

            // Simular breve tiempo de respuesta natural
            setTimeout(() => {
                const reply = getSashaResponse(trimmed);
                appendChatMessage('sasha', reply.answer, reply.alertVet);
                updateSashaDialogue({
                    mood: '🐶',
                    text: '¡Listo! Ya te dejé mi respuesta en el consultorio. ¿Tienes otra duda?'
                });
            }, 450);
        }

        function askQuickQuestion(question) {
            const input = document.getElementById('sasha-question-input');
            if (input) input.value = '';
            handleSashaQuestion(question);
        }

        function setupSashaQA() {
            const qaForm = document.getElementById('sasha-qa-form');
            const qaInput = document.getElementById('sasha-question-input');
            if (!qaForm || !qaInput) return;

            qaForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const q = qaInput.value;
                qaInput.value = '';
                handleSashaQuestion(q);
            });
        }

        // Menú Móvil
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });

        // ==========================================
        // VISOR DE CÓDIGO SEPARADO (HTML / CSS / JS)
        // ==========================================
        let currentCodeTab = 'html';

        function openCodeModal() {
            document.getElementById('code-modal').classList.remove('hidden');
            switchCodeTab('html');
        }

        function closeCodeModal() {
            document.getElementById('code-modal').classList.add('hidden');
        }

        function switchCodeTab(tab) {
            currentCodeTab = tab;
            const display = document.getElementById('code-display');
            
            // Actualizar estilos de pestañas
            ['html', 'css', 'js'].forEach(t => {
                const btn = document.getElementById(`tab-${t}`);
                if (t === tab) {
                    btn.className = 'code-tab px-4 py-2.5 rounded-t-xl font-mono text-sm font-bold bg-gray-900 text-coral border-t border-x border-gray-700';
                } else {
                    btn.className = 'code-tab px-4 py-2.5 rounded-t-xl font-mono text-sm font-bold text-gray-400 hover:text-white';
                }
            });

            if (tab === 'css') {
                display.textContent = document.getElementById('main-styles').textContent.trim();
            } else if (tab === 'js') {
                display.textContent = document.getElementById('main-script').textContent.trim();
            } else {
                // Versión limpia de HTML enlazando styles.css y script.js
                display.textContent = `<!-- ARCHIVO: index.html -->
<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clínica Veterinaria Huellitas & Amor | Con Sasha</title>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Enlace a tu hoja de estilos separada -->
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Contenido completo de la clínica y widget SVG de Sasha -->
    ${document.querySelector('header').outerHTML}
    
    <!-- Secciones: #inicio, #servicios, #equipo, #tips, #agendar y Footer -->
    <!-- (Usa el código completo de esta página enlazando styles.css y script.js) -->

    <!-- Enlace a tu archivo JavaScript separado -->
    <script src="script.js"><\/script>
</body>
</html>`;
            }
        }

        function copyActiveCode() {
            const codeText = document.getElementById('code-display').textContent;
            const textarea = document.createElement('textarea');
            textarea.value = codeText;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);

            const btn = document.getElementById('copy-code-btn');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>¡Copiado!</span>';
            setTimeout(() => btn.innerHTML = originalHTML, 2000);
        }

        // Inicialización general al cargar
        window.addEventListener('DOMContentLoaded', () => {
            renderServices();
            setupScrollObserver();
            setupAppointmentForm();
            setupSashaQA();
        });