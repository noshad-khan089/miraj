 // Mobile Menu Toggle
        function toggleMenu() {
            document.getElementById('mobileMenu').classList.toggle('open');
        }

        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('nav-scrolled');
            } else {
                navbar.classList.remove('nav-scrolled');
            }
            
            if (window.scrollY > 500) {
                backToTop.style.opacity = '1';
                backToTop.style.pointerEvents = 'auto';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.pointerEvents = 'none';
            }
        });

        // Toast notification
        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMsg').textContent = msg;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 4000);
        }

        // Contact Form
        function handleSubmit(e) {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            btn.innerHTML = '<iconify-icon icon="lucide:loader-2" width="18" class="animate-spin"></iconify-icon> Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<iconify-icon icon="lucide:check" width="18"></iconify-icon> Sent Successfully!';
                btn.classList.remove('bg-brand');
                btn.classList.add('bg-green-500');
                showToast('Aapka message successfully send ho gaya! Main jald hi rabta karunga.');
                
                setTimeout(() => {
                    btn.innerHTML = '<span>Message Send Karein</span><iconify-icon icon="lucide:send" width="16"></iconify-icon>';
                    btn.classList.remove('bg-green-500');
                    btn.classList.add('bg-brand');
                    btn.disabled = false;
                    document.getElementById('contactForm').reset();
                }, 3000);
            }, 1500);
        }

        // Stress Level Meter Animation
        const stressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.dataset.width;
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stress-meter').forEach(bar => stressObserver.observe(bar));

        // Scroll Animations
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.filter = 'blur(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('section > div').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.filter = 'blur(4px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.16,1,0.3,1)';
            scrollObserver.observe(el);
        });

        // Quiz System
        const quizData = [
            {
                q: "Kya aap lagatar pareshan aur ghabraye hue mehsoos karte hain?",
                options: ["Kabhi nahi", "Kabhi kabhi", "Aksar", "Hamesha"]
            },
            {
                q: "Kya aapki neend aaram se nahi aati?",
                options: ["Nahi, neend theek hai", "Mujhe thodi mushkil hoti hai", "Haan, bohat mushkil hai", "Bilkul neend nahi aati"]
            },
            {
                q: "Kya aapka khaane ka shauq kam ho gaya hai?",
                options: ["Nahi", "Thoda kam", "Haan bohat kam", "Bilkul nahi khata"]
            },
            {
                q: "Kya aapko lagata hai ke aap apne issues handle nahi kar sakte?",
                options: ["Nahi, main theek se handle karta hoon", "Kabhi kabhi mushkil hoti hai", "Haan, bohat mushkil hai", "Main bilkul helpless mehsoos karta hoon"]
            },
            {
                q: "Kya aap logon se milna chhodna chahte hain?",
                options: ["Nahi", "Kabhi kabhi", "Haan aksar", "Haan hamesha"]
            }
        ];

        let currentQ = 0;
        let scores = [];

        function renderQuiz() {
            const container = document.getElementById('quizQuestions');
            if (currentQ < quizData.length) {
                const q = quizData[currentQ];
                container.innerHTML = `
                    <div class="text-left">
                        <div class="flex items-center justify-between mb-6">
                            <span class="text-white/40 text-xs font-bold uppercase tracking-wider">Sawal ${currentQ + 1} / ${quizData.length}</span>
                            <div class="flex gap-1">
                                ${quizData.map((_, i) => `<div class="w-8 h-1 rounded-full ${i <= currentQ ? 'bg-white' : 'bg-white/20'} transition-all"></div>`).join('')}
                            </div>
                        </div>
                        <h3 class="text-white font-semibold text-lg leading-relaxed">${q.q}</h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                            ${q.options.map((opt, i) => `
                                <button onclick="answerQuiz(${i})" class="text-left px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white/70 text-sm hover:bg-white/15 hover:border-white/30 hover:text-white transition-all duration-300">
                                    ${opt}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else {
                showResult();
            }
        }

        function answerQuiz(score) {
            scores.push(score);
            currentQ++;
            renderQuiz();
        }

        function showResult() {
            document.getElementById('quizQuestions').classList.add('hidden');
            const resultDiv = document.getElementById('quizResult');
            resultDiv.classList.remove('hidden');
            
            const total = scores.reduce((a, b) => a + b, 0);
            const maxScore = quizData.length * 3;
            const percentage = Math.round((total / maxScore) * 100);
            
            let level, color, advice;
            if (percentage <= 25) {
                level = "Low Stress";
                color = "text-green-400";
                advice = "Aapka stress level normal hai. Bas apni zahni sehat ka khayal rakhein aur healthy lifestyle follow karein.";
            } else if (percentage <= 50) {
                level = "Moderate Stress";
                color = "text-yellow-400";
                advice = "Aapka stress level medium hai. Relaxation techniques aur proper sleep se aap isko control kar sakte hain. Agar barhe toh counseling lein.";
            } else if (percentage <= 75) {
                level = "High Stress";
                color = "text-orange-400";
                advice = "Aapka stress level high hai. Meri salahi hai ke aap jald hi kisi psychologist se milen. CBT therapy bohat madad degi.";
            } else {
                level = "Severe Stress — Immediate Help Needed";
                color = "text-red-400";
                advice = "Aapka stress level bohat high hai! PLEASE aaj hi kisi mental health professional se rabta karein. Yeh aapki sehat ke liye zaroori hai.";
            }

            resultDiv.innerHTML = `
                <div class="text-center">
                    <div class="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                        <span class="font-oswald font-bold text-4xl text-white">${percentage}%</span>
                    </div>
                    <h3 class="font-oswald font-semibold text-2xl ${color} uppercase tracking-tight">${level}</h3>
                    <p class="text-white/60 text-sm font-light leading-relaxed mt-4 max-w-lg mx-auto">${advice}</p>
                    <div class="flex flex-wrap justify-center gap-4 mt-8">
                        <a href="#contact" class="bg-white text-brand text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:shadow-lg transition-all">
                            Appointment Book Karein
                        </a>
                        <button onclick="resetQuiz()" class="glass text-white text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-white/15 transition-all">
                            Dobara Check Karein
                        </button>
                    </div>
                </div>
            `;
        }

        function resetQuiz() {
            currentQ = 0;
            scores = [];
            document.getElementById('quizResult').classList.add('hidden');
            document.getElementById('quizQuestions').classList.remove('hidden');
            renderQuiz();
        }

        // Initialize Quiz
        renderQuiz();