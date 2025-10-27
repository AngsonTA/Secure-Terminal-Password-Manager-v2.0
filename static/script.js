// Application state and functionality
        class PasswordManager {
            constructor() {
                this.sessionStartTime = new Date();
                this.stats = {
                    passwordsChecked: 0,
                    passwordsGenerated: 0,
                    encryptions: 0,
                    decryptions: 0
                };
                this.encryptionMode = 'passphrase';
                this.decryptionMode = 'passphrase';
                this.generatedPassword = '';
                this.encryptedData = '';
                this.decryptedData = '';
                
                this.initializeApp();
            }
            
            initializeApp() {
                this.showBootSequence();
                this.initializeMatrix();
                this.initializeEventListeners();
                this.startSystemTime();
            }
            
            showBootSequence() {
                const bootMessages = [
                    "INITIALIZING SYSTEM...",
                    "LOADING SECURITY MODULES... [OK]",
                    "CHECKING INTEGRITY... [OK]",
                    "ESTABLISHING SECURE CONNECTION... [OK]",
                    "READY."
                ];
                
                let messageIndex = 0;
                const bootText = document.getElementById('boot-text');
                
                const showNextMessage = () => {
                    if (messageIndex < bootMessages.length) {
                        bootText.textContent = bootMessages[messageIndex];
                        messageIndex++;
                        setTimeout(showNextMessage, 600);
                    } else {
                        setTimeout(() => {
                            document.getElementById('boot-sequence').style.display = 'none';
                        }, 1000);
                    }
                };
                
                showNextMessage();
            }
            
            initializeMatrix() {
                const canvas = document.getElementById('matrix-canvas');
                const ctx = canvas.getContext('2d');
                
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                
                const matrixChars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF';
                const fontSize = 14;
                const columns = canvas.width / fontSize;
                const drops = new Array(Math.floor(columns)).fill(1);
                
                const drawMatrix = () => {
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    
                    ctx.fillStyle = '#00ff00';
                    ctx.font = fontSize + 'px monospace';
                    
                    for (let i = 0; i < drops.length; i++) {
                        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                        
                        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                            drops[i] = 0;
                        }
                        drops[i]++;
                    }
                };
                
                setInterval(drawMatrix, 35);
                
                // Handle window resize
                window.addEventListener('resize', () => {
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                });
            }
            
            initializeEventListeners() {
                // Menu navigation
                document.querySelectorAll('.menu-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        const feature = e.currentTarget.dataset.feature;
                        if (feature && feature !== 'exit') {
                            this.showFeatureScreen(feature);
                        }
                    });
                });
                
                // Password visibility toggle
                document.getElementById('toggle-visibility').addEventListener('click', () => {
                    this.togglePasswordVisibility();
                });
                
                // Real-time password analysis
                document.getElementById('password-input').addEventListener('input', () => {
                    this.analyzePassword();
                });
            }
            
            startSystemTime() {
                const updateTime = () => {
                    const now = new Date();
                    const timeString = now.toTimeString().split(' ')[0];
                    document.getElementById('system-time').textContent = timeString;
                    
                    // Update session time
                    const sessionDuration = Math.floor((now - this.sessionStartTime) / 1000);
                    const hours = Math.floor(sessionDuration / 3600).toString().padStart(2, '0');
                    const minutes = Math.floor((sessionDuration % 3600) / 60).toString().padStart(2, '0');
                    const seconds = (sessionDuration % 60).toString().padStart(2, '0');
                    document.getElementById('session-time').textContent = `${hours}:${minutes}:${seconds}`;
                };
                
                updateTime();
                setInterval(updateTime, 1000);
            }
            
            showMainMenu() {
                // Hide all feature screens
                document.querySelectorAll('.feature-screen').forEach(screen => {
                    screen.classList.remove('active');
                });
                
                // Show main menu
                document.getElementById('main-menu').style.display = 'flex';
            }
            
            showFeatureScreen(feature) {
                // Hide main menu
                document.getElementById('main-menu').style.display = 'none';
                
                // Hide all feature screens
                document.querySelectorAll('.feature-screen').forEach(screen => {
                    screen.classList.remove('active');
                });
                
                // Show selected feature screen
                const screenId = feature + '-screen';
                const screen = document.getElementById(screenId);
                if (screen) {
                    screen.classList.add('active');
                }
                
                // Update stats
                this.updateStats();
            }
            
            togglePasswordVisibility() {
                const input = document.getElementById('password-input');
                const toggle = document.getElementById('toggle-visibility');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    toggle.textContent = '[HIDE]';
                } else {
                    input.type = 'password';
                    toggle.textContent = '[SHOW]';
                }
            }
            
            analyzePassword() {
                const password = document.getElementById('password-input').value;
                
                if (!password) {
                    document.getElementById('password-analysis').style.display = 'none';
                    document.getElementById('strength-display').style.display = 'none';
                    return;
                }
                
                // Count character types
                const analysis = this.ratePassword(password);
                
                // Display analysis report
                const report = this.generateAnalysisReport(analysis);
                document.getElementById('password-analysis').innerHTML = report;
                document.getElementById('password-analysis').style.display = 'block';
                
                // Update strength display
                this.updateStrengthMeter(analysis.score, analysis.remarks);
                
                this.stats.passwordsChecked++;
            }
            
            ratePassword(password) {
                let score = 0;
                const lower = password.replace(/[^a-z]/g, '').length;
                const upper = password.replace(/[^A-Z]/g, '').length;
                const digits = password.replace(/[^0-9]/g, '').length;
                const special = password.replace(/[^!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, '').length - (password.length - lower - upper - digits - password.replace(/[^ ]/g, '').length);
                const spaces = password.replace(/[^ ]/g, '').length;
                const length = password.length;
                
                // Length scoring (following Python logic)
                if (length >= 12) score += 2;
                else if (length >= 8) score += 1;
                
                // Character categories
                if (lower) score += 1;
                if (upper) score += 1;
                if (digits) score += 1;
                if (special) score += 1;
                if (spaces) score += 1;
                
                let remarks, message;
                if (score <= 2) {
                    remarks = "Weak 😞";
                    message = "CRITICAL: PASSWORD COMPROMISED";
                } else if (score >= 3 && score <= 4) {
                    remarks = "Medium 🙂";
                    message = "WARNING: PASSWORD MODERATE";
                } else {
                    remarks = "Strong 💪";
                    message = "SECURE: PASSWORD STRONG";
                }
                
                return { lower, upper, digits, special, spaces, length, score, remarks, message };
            }
            
            generateAnalysisReport(analysis) {
                return `╔══════════════════════════════════╗
║ PASSWORD ANALYSIS REPORT         ║
╠══════════════════════════════════╣
║ LENGTH:           ${analysis.length.toString().padStart(2)} chars       ║
║ LOWERCASE:        ${analysis.lower.toString().padStart(2)} found        ║
║ UPPERCASE:        ${analysis.upper.toString().padStart(2)} found        ║
║ DIGITS:           ${analysis.digits.toString().padStart(2)} found        ║
║ SPECIAL CHARS:    ${analysis.special.toString().padStart(2)} found        ║
║ SPACES:           ${analysis.spaces.toString().padStart(2)} found        ║
╠══════════════════════════════════╣
║ SECURITY SCORE:   ${analysis.score}/7            ║
║ STATUS:           ${analysis.remarks.padEnd(13)} ║
║ ${analysis.message.padEnd(32)} ║
╚══════════════════════════════════╝`;
            }
            
            updateStrengthMeter(score, remarks) {
                const display = document.getElementById('strength-display');
                const fill = document.getElementById('strength-fill');
                const scoreText = document.getElementById('strength-score');
                
                display.style.display = 'flex';
                
                const percentage = (score / 7) * 100;
                fill.style.width = percentage + '%';
                scoreText.textContent = `${score}/7 - ${remarks}`;
                
                // Color coding
                if (score <= 2) {
                    fill.style.background = '#ff0000';
                } else if (score >= 3 && score <= 4) {
                    fill.style.background = '#ffaa00';
                } else {
                    fill.style.background = '#00ff00';
                }
            }
            
            generatePassword() {
                const length = parseInt(document.getElementById('pwd-length').value) || 12;
                
                if (length < 8) {
                    this.showMessage('ERROR: Length should be at least 8 characters!', 'error');
                    return;
                }
                
                const lowercase = 'abcdefghijklmnopqrstuvwxyz';
                const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const digits = '0123456789';
                const special = '!@#$%^&*()_+-=[]{}|;:,.<>?/';
                
                // Ensure at least one character from each category
                let password = '';
                password += lowercase[Math.floor(Math.random() * lowercase.length)];
                password += uppercase[Math.floor(Math.random() * uppercase.length)];
                password += digits[Math.floor(Math.random() * digits.length)];
                password += special[Math.floor(Math.random() * special.length)];
                
                // Fill remaining length
                const allChars = lowercase + uppercase + digits + special;
                for (let i = 4; i < length; i++) {
                    password += allChars[Math.floor(Math.random() * allChars.length)];
                }
                
                // Shuffle the password
                password = password.split('').sort(() => Math.random() - 0.5).join('');
                
                this.generatedPassword = password;
                
                // Display result
                const output = document.getElementById('generated-output');
                output.innerHTML = `GENERATED PASSWORD: <span style="color: #00ffff; text-shadow: 0 0 5px #00ffff;">${password}</span>`;
                output.style.display = 'block';
                
                document.getElementById('copy-generated').style.display = 'block';
                
                this.stats.passwordsGenerated++;
                this.showMessage('✓ PASSWORD GENERATED SUCCESSFULLY', 'success');
            }
            
            selectEncryptionMode(mode) {
                this.encryptionMode = mode;
                
                // Update UI
                document.querySelectorAll('#encrypt-data-screen .mode-option').forEach(opt => {
                    opt.classList.remove('active');
                });
                document.querySelector(`#encrypt-data-screen .mode-option[data-mode="${mode}"]`).classList.add('active');
                
                if (mode === 'passphrase') {
                    document.getElementById('passphrase-group').style.display = 'block';
                    document.getElementById('keyfile-group').style.display = 'none';
                } else {
                    document.getElementById('passphrase-group').style.display = 'none';
                    document.getElementById('keyfile-group').style.display = 'block';
                }
            }
            
            selectDecryptionMode(mode) {
                this.decryptionMode = mode;
                
                // Update UI
                document.querySelectorAll('#decrypt-data-screen .mode-option').forEach(opt => {
                    opt.classList.remove('active');
                });
                document.querySelector(`#decrypt-data-screen .mode-option[data-mode="${mode}"]`).classList.add('active');
                
                if (mode === 'passphrase') {
                    document.getElementById('decrypt-passphrase-group').style.display = 'block';
                    document.getElementById('decrypt-keyfile-group').style.display = 'none';
                } else {
                    document.getElementById('decrypt-passphrase-group').style.display = 'none';
                    document.getElementById('decrypt-keyfile-group').style.display = 'block';
                }
            }
            
            encryptData() {
                const data = document.getElementById('encrypt-input').value;
                if (!data) {
                    this.showMessage('ERROR: No data to encrypt', 'error');
                    return;
                }
                
                let encrypted = '';
                
                if (this.encryptionMode === 'passphrase') {
                    const passphrase = document.getElementById('encrypt-passphrase').value;
                    if (!passphrase) {
                        this.showMessage('ERROR: Passphrase required', 'error');
                        return;
                    }
                    
                    // Simulate encryption with Base64 + passphrase hash
                    const salt = Math.random().toString(36).substring(2, 15);
                    encrypted = btoa(salt + ':' + data + ':' + btoa(passphrase));
                } else {
                    // Simulate keyfile encryption
                    const keyId = 'SK' + Date.now().toString(36);
                    encrypted = btoa(keyId + ':' + data);
                }
                
                this.encryptedData = encrypted;
                
                // Show processing animation
                const output = document.getElementById('encrypt-output');
                output.innerHTML = '<div class="processing">ENCRYPTING...</div>';
                output.style.display = 'block';
                
                setTimeout(() => {
                    output.innerHTML = `ENCRYPTED DATA:\n${encrypted}`;
                    document.getElementById('copy-encrypted').style.display = 'block';
                    this.stats.encryptions++;
                    this.showMessage('✓ ENCRYPTION COMPLETED', 'success');
                }, 1500);
            }
            
            decryptData() {
                const encryptedInput = document.getElementById('decrypt-input').value.trim();
                if (!encryptedInput) {
                    this.showMessage('ERROR: No encrypted data provided', 'error');
                    return;
                }
                
                try {
                    let decrypted = '';
                    
                    if (this.decryptionMode === 'passphrase') {
                        const passphrase = document.getElementById('decrypt-passphrase').value;
                        if (!passphrase) {
                            this.showMessage('ERROR: Passphrase required', 'error');
                            return;
                        }
                        
                        // Simulate decryption
                        const decoded = atob(encryptedInput);
                        const parts = decoded.split(':');
                        if (parts.length >= 3) {
                            const originalData = parts[1];
                            const storedPassphrase = atob(parts[2]);
                            
                            if (storedPassphrase === passphrase) {
                                decrypted = originalData;
                            } else {
                                throw new Error('Invalid passphrase');
                            }
                        } else {
                            throw new Error('Invalid encrypted data format');
                        }
                    } else {
                        // Simulate keyfile decryption
                        const decoded = atob(encryptedInput);
                        const parts = decoded.split(':');
                        if (parts.length >= 2) {
                            decrypted = parts[1];
                        } else {
                            throw new Error('Invalid encrypted data format');
                        }
                    }
                    
                    this.decryptedData = decrypted;
                    
                    // Show processing animation
                    const output = document.getElementById('decrypt-output');
                    output.innerHTML = '<div class="processing">DECRYPTING...</div>';
                    output.style.display = 'block';
                    
                    setTimeout(() => {
                        output.innerHTML = `DECRYPTED DATA:\n${decrypted}`;
                        document.getElementById('copy-decrypted').style.display = 'block';
                        this.stats.decryptions++;
                        this.showMessage('✓ DECRYPTION COMPLETED', 'success');
                    }, 1500);
                    
                } catch (error) {
                    this.showMessage('✗ DECRYPTION FAILED - INVALID CREDENTIALS', 'error');
                }
            }
            
            copyToClipboard(dataType) {
                let textToCopy = '';
                
                switch(dataType) {
                    case 'generated-password':
                        textToCopy = this.generatedPassword;
                        break;
                    case 'encrypted-data':
                        textToCopy = this.encryptedData;
                        break;
                    case 'decrypted-data':
                        textToCopy = this.decryptedData;
                        break;
                }
                
                if (textToCopy && navigator.clipboard) {
                    navigator.clipboard.writeText(textToCopy).then(() => {
                        this.showMessage('✅ COPIED TO SYSTEM MEMORY', 'success');
                    }).catch(() => {
                        this.showMessage('✗ COPY FAILED', 'error');
                    });
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = textToCopy;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    this.showMessage('✅ COPIED TO SYSTEM MEMORY', 'success');
                }
            }
            
            showMessage(message, type) {
                // Remove existing message
                const existing = document.querySelector('.temp-message');
                if (existing) {
                    existing.remove();
                }
                
                // Create new message
                const msgEl = document.createElement('div');
                msgEl.className = `status-message status-${type} temp-message`;
                msgEl.textContent = message;
                msgEl.style.position = 'fixed';
                msgEl.style.top = '20px';
                msgEl.style.right = '20px';
                msgEl.style.zIndex = '1001';
                
                document.body.appendChild(msgEl);
                
                setTimeout(() => {
                    if (msgEl.parentNode) {
                        msgEl.parentNode.removeChild(msgEl);
                    }
                }, 3000);
            }
            
            updateStats() {
                // Update statistics in system info
                document.getElementById('passwords-checked').textContent = this.stats.passwordsChecked;
                document.getElementById('passwords-generated').textContent = this.stats.passwordsGenerated;
                document.getElementById('encryptions-count').textContent = this.stats.encryptions;
                document.getElementById('decryptions-count').textContent = this.stats.decryptions;
            }
        }
        
        // Initialize the application
        let app;
        document.addEventListener('DOMContentLoaded', () => {
            app = new PasswordManager();
        });