const { useState, useEffect } = React;

// In-memory admin authentication
let adminAuth = { isAuthenticated: false, username: null };

// MongoDB Configuration
const MONGODB_CONFIG = {
    connectionString: 'mongodb://admin:mongodb+srv://sumanDhali:<A2+B2=C2>@mrlabs.pcdwhrx.mongodb.net/?appName=mrlabswhWeEjnOL7eNtBCPfNXHNtHR8mtEd1ROCNEFbOPnqKPzj8dN@f97c59b9-ddfa-4e73-893b-17d9e65801ec.asia-south1.firestore.goog:443/default?loadBalanced=true&tls=true&authMechanism=SCRAM-SHA-256&retryWrites=false',
    database: 'default',
    collection: 'messages'
};

// Helper: attach ripple to buttons
function attachRipple(e) {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + 'px';
    ripple.style.left = e.clientX - rect.left - rect.width / 2 + 'px';
    ripple.style.top = e.clientY - rect.top - rect.height / 2 + 'px';
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

// Navigation Component
function Navigation({ currentPage, setCurrentPage }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const navItems = ['Home', 'Tools', 'About', 'Team', 'Services', 'Contact']; // keep order
    
    const handleNavClick = (page) => {
        // fade-out effect before navigation
        document.body.classList.add('fade-out');
        setTimeout(() => {
            setCurrentPage(page);
            setMobileMenuOpen(false);
            document.body.classList.remove('fade-out');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 400);
    };
    
    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-300`} style={{background: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255, 215, 0, 0.3)', boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.5)' : 'none'}}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center cursor-pointer floating-logo" onClick={() => handleNavClick('Home')}>
                        <h1 className="text-2xl font-bold text-gradient" style={{letterSpacing: '0.05em'}}>M R Labs</h1>
                    </div>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map(item => (
                            <button
                                key={item}
                                onClick={handleNavClick.bind(null, item)}
                                className={`nav-link px-3 py-2 text-sm font-medium transition-colors ${currentPage === item ? 'active text-gradient' : 'text-white hover:text-gradient'}`}
                                style={{fontWeight: currentPage === item ? 600 : 400}}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                    
                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#FFD700">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-black/95 backdrop-blur-md shadow-lg" style={{borderTop: '1px solid rgba(255, 215, 0, 0.3)'}}>
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navItems.map(item => (
                            <button
                                key={item}
                                onClick={handleNavClick.bind(null, item)}
                                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${currentPage === item ? 'text-gradient' : 'text-white hover:bg-white/10'}`}
                                style={{borderLeft: currentPage === item ? '3px solid #FFD700' : 'none'}}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}

// Home Page
function HomePage({ setCurrentPage }) {
    useEffect(() => {
        // Scroll reveal on mount
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
        );
        
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    
    return (
        <div className="fade-in">
            <section className="min-h-screen flex items-center justify-center px-4 pt-16" style={{background: 'radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.15) 0%, rgba(10, 10, 10, 0.95) 70%)', paddingTop: '140px', paddingBottom: '140px'}}>
                <div className="max-w-6xl mx-auto text-center">
                    <img src="gg.jpg" alt="M R Labs" className="hero-logo floating-logo mx-auto" onError={(e) => e.target.style.display = 'none'} />
                    <h1 className="font-bold mb-6 text-gradient floating-logo" style={{fontSize: '72px', letterSpacing: '0.15em', animation: 'slideUp 0.7s ease-out'}}>M R Labs</h1>
                    <p className="mb-4 font-light" style={{color: '#FFD700', fontWeight: 300, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '32px', animation: 'slideUp 0.7s 0.2s ease-out backwards'}}>Innovation Beyond Boundaries</p>
                    <p className="mb-12 max-w-3xl mx-auto" style={{color: '#e0e0e0', fontSize: '20px', lineHeight: '1.8', animation: 'slideUp 0.7s 0.4s ease-out backwards'}}>
                        A cutting-edge technology company pioneering solutions in AI, web development, and digital transformation
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{animation: 'slideUp 0.7s 0.6s ease-out backwards'}}>
                        <button onClick={(e) => { attachRipple(e); setTimeout(() => setCurrentPage('Tools'), 300); }} className="btn-animate px-8 py-4 rounded-full font-semibold text-lg gold-glow" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700', letterSpacing: '0.1em'}}>
                            Explore Tools
                        </button>
                        <button onClick={(e) => { attachRipple(e); setTimeout(() => setCurrentPage('Services'), 300); }} className="btn-animate px-8 py-4 rounded-full font-semibold text-lg gold-glow" style={{background: 'transparent', border: '2px solid #D4AF37', color: '#D4AF37', letterSpacing: '0.1em'}}>
                            Our Services
                        </button>
                    </div>
                </div>
            </section>
            
            <section className="px-4" style={{paddingTop: '140px', paddingBottom: '140px'}}>
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[{ icon: '🎯', title: 'Mission', text: 'To empower businesses with innovative technology solutions that drive growth and transformation' },
                          { icon: '🔮', title: 'Vision', text: 'To be the leading technology partner for companies seeking to leverage cutting-edge innovations' },
                          { icon: '⭐', title: 'Values', text: 'Innovation, Excellence, Integrity, and Collaboration guide everything we do' }].map((item, i) => (
                            <div key={i} className={`card-hover card-enter card-enter-${i + 1} glass-card rounded-2xl transition-all duration-300`} style={{minHeight: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                                <div className="icon-rotate text-4xl mb-4" style={{filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5)', fontSize: '56px'}}>{item.icon}</div>
                                <h3 className="font-bold mb-4 text-gradient" style={{letterSpacing: '0.12em', fontSize: '32px'}}>{item.title}</h3>
                                <p style={{color: '#e0e0e0', lineHeight: '1.8', fontSize: '18px'}}>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

// Calculator Component
function Calculator() {
    const [display, setDisplay] = useState('0');
    const [firstOperand, setFirstOperand] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);
    
    const handleNumber = (num) => {
        if (waitingForOperand) {
            setDisplay(String(num));
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? String(num) : display + num);
        }
    };
    
    const handleDecimal = () => {
        if (waitingForOperand) {
            setDisplay('0.');
            setWaitingForOperand(false);
        } else if (!display.includes('.')) {
            setDisplay(display + '.');
        }
    };
    
    const handleOperator = (nextOperator) => {
        const inputValue = parseFloat(display);
        
        if (firstOperand === null) {
            setFirstOperand(inputValue);
        } else if (operator) {
            const result = performCalculation(firstOperand, inputValue, operator);
            setDisplay(String(result));
            setFirstOperand(result);
        }
        
        setWaitingForOperand(true);
        setOperator(nextOperator);
    };
    
    const performCalculation = (first, second, op) => {
        switch (op) {
            case '+': return first + second;
            case '-': return first - second;
            case '×': return first * second;
            case '÷': return second === 0 ? 'Error' : first / second;
            default: return second;
        }
    };
    
    const handleEquals = () => {
        const inputValue = parseFloat(display);
        
        if (operator && firstOperand !== null) {
            const result = performCalculation(firstOperand, inputValue, operator);
            
            if (result === 'Error' || !isFinite(result)) {
                setDisplay('Error');
            } else {
                const rounded = Math.round(result * 1000000000) / 1000000000;
                setDisplay(String(rounded));
            }
            setFirstOperand(null);
            setOperator(null);
            setWaitingForOperand(true);
        }
    };
    
    const handleClear = () => setDisplay('0');
    const handleAllClear = () => {
        setDisplay('0');
        setFirstOperand(null);
        setOperator(null);
        setWaitingForOperand(false);
    };
    
    const Button = ({ children, onClick, className = '', span = false }) => (
        <button onClick={onClick} className={`btn-animate rounded-xl p-4 text-xl font-semibold transition-colors gold-glow ${span ? 'col-span-2' : ''} ${className}`} style={{background: 'rgba(0, 0, 0, 0.6)', border: '1px solid rgba(255, 215, 0, 0.4)', color: '#FFD700'}}>
            {children}
        </button>
    );
    
    return (
        <div className="glass-card p-6 rounded-2xl max-w-md mx-auto">
            <div className="rounded-xl p-6 mb-4 text-right" style={{background: 'rgba(0, 0, 0, 0.7)', border: '2px solid rgba(255, 215, 0, 0.4)'}}>
                <div className="text-4xl font-bold break-all" style={{color: '#FFD700'}}>{display}</div>
                {operator && firstOperand !== null && (
                    <div className="text-sm mt-2" style={{color: '#D4AF37'}}>{firstOperand} {operator}</div>
                )}
            </div>
            <div className="grid grid-cols-4 gap-3">
                <Button onClick={handleAllClear}>AC</Button>
                <Button onClick={handleClear}>C</Button>
                <Button onClick={() => setDisplay(String(parseFloat(display) / 100))}>%</Button>
                <Button onClick={() => handleOperator('÷')}>÷</Button>
                
                <Button onClick={() => handleNumber(7)}>7</Button>
                <Button onClick={() => handleNumber(8)}>8</Button>
                <Button onClick={() => handleNumber(9)}>9</Button>
                <Button onClick={() => handleOperator('×')}>×</Button>
                
                <Button onClick={() => handleNumber(4)}>4</Button>
                <Button onClick={() => handleNumber(5)}>5</Button>
                <Button onClick={() => handleNumber(6)}>6</Button>
                <Button onClick={() => handleOperator('-')}>-</Button>
                
                <Button onClick={() => handleNumber(1)}>1</Button>
                <Button onClick={() => handleNumber(2)}>2</Button>
                <Button onClick={() => handleNumber(3)}>3</Button>
                <Button onClick={() => handleOperator('+')}>+</Button>
                
                <Button onClick={() => handleNumber(0)} span>0</Button>
                <Button onClick={handleDecimal}>.</Button>
                <Button onClick={handleEquals}>=</Button>
            </div>
        </div>
    );
}

// Quadratic Solver Component
function QuadraticSolver() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    
    const solveEquation = () => {
        setError('');
        setResult(null);
        
        const aNum = parseFloat(a);
        const bNum = parseFloat(b);
        const cNum = parseFloat(c);
        
        if (isNaN(aNum) || isNaN(bNum) || isNaN(cNum)) {
            setError('Please enter valid numbers for all coefficients');
            return;
        }
        
        if (aNum === 0) {
            setError('Coefficient a cannot be zero');
            return;
        }
        
        const discriminant = bNum * bNum - 4 * aNum * cNum;
        
        if (discriminant > 0) {
            const root1 = (-bNum + Math.sqrt(discriminant)) / (2 * aNum);
            const root2 = (-bNum - Math.sqrt(discriminant)) / (2 * aNum);
            setResult({ type: 'real', root1: root1.toFixed(4), root2: root2.toFixed(4), discriminant: discriminant.toFixed(4) });
        } else if (discriminant === 0) {
            const root = -bNum / (2 * aNum);
            setResult({ type: 'equal', root: root.toFixed(4), discriminant: '0' });
        } else {
            const realPart = (-bNum / (2 * aNum)).toFixed(4);
            const imagPart = (Math.sqrt(-discriminant) / (2 * aNum)).toFixed(4);
            setResult({ type: 'complex', realPart, imagPart, discriminant: discriminant.toFixed(4) });
        }
    };
    
    return (
        <div className="glass-card p-6 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-gradient" style={{letterSpacing: '0.05em'}}>Quadratic Equation Solver</h3>
            <p className="mb-6" style={{color: '#e0e0e0'}}>Solve equations of the form: ax² + bx + c = 0</p>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Coefficient a</label>
                    <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} placeholder="a" className="w-full input-glow rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Coefficient b</label>
                    <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} placeholder="b" className="w-full input-glow rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}} />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Coefficient c</label>
                    <input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} placeholder="c" className="w-full input-glow rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}} />
                </div>
            </div>
            
            <div className="flex gap-4 mb-6">
                <button onClick={solveEquation} className="btn-animate flex-1 py-3 rounded-lg font-semibold gold-glow" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700'}}>Solve Equation</button>
                <button onClick={() => { setA(''); setB(''); setC(''); setResult(null); setError(''); }} className="btn-animate flex-1 py-3 rounded-lg font-semibold gold-glow" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#e0e0e0'}}>Reset</button>
            </div>
            
            {error && (
                <div className="rounded-lg p-4 mb-6" style={{background: 'rgba(255, 84, 89, 0.15)', border: '1px solid rgba(255, 84, 89, 0.4)'}}>
                    <p className="font-medium" style={{color: '#ff5459'}}>⚠ {error}</p>
                </div>
            )}
            
            {result && (
                <div className="rounded-lg p-6" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.4)'}}>
                    <h4 className="text-lg font-bold mb-4 text-gradient">Solution:</h4>
                    {result.type === 'real' && (
                        <div className="space-y-3">
                            <p style={{color: '#e0e0e0'}}><span className="font-semibold">Two real and distinct roots:</span></p>
                            <div className="rounded-lg p-4" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)'}}>
                                <p className="text-xl font-mono" style={{color: '#FFD700'}}>x₁ = {result.root1}</p>
                                <p className="text-xl font-mono mt-2" style={{color: '#FFD700'}}>x₂ = {result.root2}</p>
                            </div>
                            <p className="text-sm" style={{color: '#D4AF37'}}>Discriminant (Δ) = {result.discriminant}</p>
                        </div>
                    )}
                    {result.type === 'equal' && (
                        <div className="space-y-3">
                            <p style={{color: '#e0e0e0'}}><span className="font-semibold">One real root (repeated):</span></p>
                            <div className="rounded-lg p-4" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)'}}>
                                <p className="text-xl font-mono" style={{color: '#FFD700'}}>x = {result.root}</p>
                            </div>
                            <p className="text-sm" style={{color: '#D4AF37'}}>Discriminant (Δ) = {result.discriminant}</p>
                        </div>
                    )}
                    {result.type === 'complex' && (
                        <div className="space-y-3">
                            <p style={{color: '#e0e0e0'}}><span className="font-semibold">Two complex conjugate roots:</span></p>
                            <div className="rounded-lg p-4" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)'}}>
                                <p className="text-xl font-mono" style={{color: '#FFD700'}}>x₁ = {result.realPart} + {result.imagPart}i</p>
                                <p className="text-xl font-mono mt-2" style={{color: '#FFD700'}}>x₂ = {result.realPart} - {result.imagPart}i</p>
                            </div>
                            <p className="text-sm" style={{color: '#D4AF37'}}>Discriminant (Δ) = {result.discriminant}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// Matrix Operations Component
function MatrixOperations() {
    const [matrixSize, setMatrixSize] = useState('2');
    const [operation, setOperation] = useState('add');
    const [matrixA, setMatrixA] = useState([['', ''], ['', '']]);
    const [matrixB, setMatrixB] = useState([['', ''], ['', '']]);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    
    useEffect(() => {
        const size = parseInt(matrixSize);
        const newMatrix = Array(size).fill(0).map(() => Array(size).fill(''));
        setMatrixA(newMatrix.map(row => [...row]));
        setMatrixB(newMatrix.map(row => [...row]));
        setResult(null);
        setError('');
    }, [matrixSize]);
    
    const updateMatrix = (matrix, setMatrix, row, col, value) => {
        const newMatrix = matrix.map(r => [...r]);
        newMatrix[row][col] = value;
        setMatrix(newMatrix);
    };
    
    const handleCalculate = () => {
        setError('');
        setResult(null);
        
        const parsedA = matrixA.map(row => row.map(val => parseFloat(val) || 0));
        const parsedB = matrixB.map(row => row.map(val => parseFloat(val) || 0));
        
        try {
            let resultMatrix;
            switch (operation) {
                case 'add':
                    resultMatrix = parsedA.map((row, i) => row.map((val, j) => val + parsedB[i][j]));
                    break;
                case 'subtract':
                    resultMatrix = parsedA.map((row, i) => row.map((val, j) => val - parsedB[i][j]));
                    break;
                case 'multiply':
                    const size = parsedA.length;
                    resultMatrix = Array(size).fill(0).map(() => Array(size).fill(0));
                    for (let i = 0; i < size; i++) {
                        for (let j = 0; j < size; j++) {
                            for (let k = 0; k < size; k++) {
                                resultMatrix[i][j] += parsedA[i][k] * parsedB[k][j];
                            }
                        }
                    }
                    break;
                case 'transpose':
                    resultMatrix = parsedA[0].map((_, i) => parsedA.map(row => row[i]));
                    break;
                case 'determinant':
                    const det = parsedA.length === 2 
                        ? parsedA[0][0] * parsedA[1][1] - parsedA[0][1] * parsedA[1][0]
                        : parsedA[0][0] * (parsedA[1][1] * parsedA[2][2] - parsedA[1][2] * parsedA[2][1]) -
                          parsedA[0][1] * (parsedA[1][0] * parsedA[2][2] - parsedA[1][2] * parsedA[2][0]) +
                          parsedA[0][2] * (parsedA[1][0] * parsedA[2][1] - parsedA[1][1] * parsedA[2][0]);
                    setResult({ type: 'scalar', value: det.toFixed(4) });
                    return;
            }
            setResult({ type: 'matrix', matrix: resultMatrix });
        } catch (err) {
            setError('Calculation error: ' + err.message);
        }
    };
    
    const needsTwoMatrices = ['add', 'subtract', 'multiply'].includes(operation);
    
    return (
        <div className="glass-card p-6 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-gradient" style={{letterSpacing: '0.05em'}}>Matrix Operations</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Matrix Size</label>
                    <select value={matrixSize} onChange={(e) => setMatrixSize(e.target.value)} className="w-full input-glow rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}}>
                        <option value="2">2×2</option>
                        <option value="3">3×3</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Operation</label>
                    <select value={operation} onChange={(e) => setOperation(e.target.value)} className="w-full input-glow rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}}>
                        <option value="add">Addition</option>
                        <option value="subtract">Subtraction</option>
                        <option value="multiply">Multiplication</option>
                        <option value="transpose">Transpose</option>
                        <option value="determinant">Determinant</option>
                    </select>
                </div>
            </div>
            
            <div className={`grid ${needsTwoMatrices ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-6 mb-6`}>
                <div>
                    <h4 className="text-lg font-semibold mb-3 text-gradient">Matrix A</h4>
                    <div className="p-4 rounded-lg" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)'}}>
                        {matrixA.map((row, i) => (
                            <div key={i} className="flex gap-2 mb-2">
                                {row.map((val, j) => (
                                    <input key={j} type="number" step="any" value={val} onChange={(e) => updateMatrix(matrixA, setMatrixA, i, j, e.target.value)} className="w-full input-glow rounded p-2 focus:outline-none text-center" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}} placeholder="0" />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                
                {needsTwoMatrices && (
                    <div>
                        <h4 className="text-lg font-semibold mb-3 text-gradient">Matrix B</h4>
                        <div className="p-4 rounded-lg" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)'}}>
                            {matrixB.map((row, i) => (
                                <div key={i} className="flex gap-2 mb-2">
                                    {row.map((val, j) => (
                                        <input key={j} type="number" step="any" value={val} onChange={(e) => updateMatrix(matrixB, setMatrixB, i, j, e.target.value)} className="w-full input-glow rounded p-2 focus:outline-none text-center" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}} placeholder="0" />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
            <div className="flex gap-4 mb-6">
                <button onClick={handleCalculate} className="btn-animate flex-1 py-3 rounded-lg font-semibold gold-glow" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700'}}>Calculate</button>
                <button onClick={() => { const size = parseInt(matrixSize); const newMatrix = Array(size).fill(0).map(() => Array(size).fill('')); setMatrixA(newMatrix.map(row => [...row])); setMatrixB(newMatrix.map(row => [...row])); setResult(null); setError(''); }} className="btn-animate flex-1 py-3 rounded-lg font-semibold gold-glow" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#e0e0e0'}}>Reset</button>
            </div>
            
            {error && (
                <div className="rounded-lg p-4 mb-6" style={{background: 'rgba(255, 84, 89, 0.15)', border: '1px solid rgba(255, 84, 89, 0.4)'}}>
                    <p className="font-medium" style={{color: '#ff5459'}}>⚠ {error}</p>
                </div>
            )}
            
            {result && (
                <div className="rounded-lg p-6" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.4)'}}>
                    <h4 className="text-lg font-bold mb-4 text-gradient">Result:</h4>
                    {result.type === 'scalar' ? (
                        <div className="rounded-lg p-6 text-center" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)'}}>
                            <p className="text-3xl font-mono" style={{color: '#FFD700'}}>{result.value}</p>
                        </div>
                    ) : (
                        <div className="rounded-lg p-4" style={{background: 'rgba(0, 0, 0, 0.7)', border: '1px solid rgba(255, 215, 0, 0.3)'}}>
                            {result.matrix.map((row, i) => (
                                <div key={i} className="flex gap-2 mb-2 justify-center">
                                    {row.map((val, j) => (
                                        <div key={j} className="rounded p-3 text-center font-mono min-w-[80px]" style={{background: 'rgba(0, 0, 0, 0.5)', border: '1px solid rgba(255, 215, 0, 0.3)', color: '#FFD700'}}>
                                            {typeof val === 'number' ? val.toFixed(2) : val}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// Tools Page
function ToolsPage() {
    const [selectedTool, setSelectedTool] = useState('calculator');
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('revealed')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    
    const tools = [
        { id: 'calculator', name: 'Calculator', icon: '🧮', desc: 'Basic calculations' },
        { id: 'quadratic', name: 'Quadratic Solver', icon: '📐', desc: 'Solve equations' },
        { id: 'matrix', name: 'Matrix Operations', icon: '🔢', desc: 'Matrix math' }
    ];
    
    return (
        <div className="px-4 fade-in" style={{paddingTop: '140px', paddingBottom: '140px'}}>
            <div className="max-w-7xl mx-auto">
                <h2 className="font-bold text-center mb-4 text-gradient" style={{letterSpacing: '0.15em', fontSize: '56px'}}>Functional Tools</h2>
                <p className="text-center" style={{color: '#e0e0e0', fontSize: '20px', marginBottom: '80px'}}>Powerful utilities at your fingertips</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {tools.map((tool, i) => (
                        <button key={tool.id} onClick={(e) => { attachRipple(e); setSelectedTool(tool.id); }} className={`card-hover card-enter card-enter-${i + 1} glass-card rounded-xl text-center transition-all ${selectedTool === tool.id ? 'gold-glow' : ''}`} style={{borderWidth: selectedTool === tool.id ? '2px' : '1px', borderColor: selectedTool === tool.id ? '#FFD700' : 'rgba(255, 215, 0, 0.3)', minHeight: '180px'}}>
                            <div className="icon-rotate text-4xl mb-3" style={{filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))', fontSize: '48px'}}>{tool.icon}</div>
                            <div className="font-semibold mb-1 text-gradient" style={{fontSize: '20px', letterSpacing: '0.1em'}}>{tool.name}</div>
                            <div className="text-xs" style={{color: '#e0e0e0', fontSize: '14px'}}>{tool.desc}</div>
                        </button>
                    ))}
                </div>
                
                <div key={selectedTool} className="fade-in">
                    {selectedTool === 'calculator' && <Calculator />}
                    {selectedTool === 'quadratic' && <QuadraticSolver />}
                    {selectedTool === 'matrix' && <MatrixOperations />}
                </div>
            </div>
        </div>
    );
}

// About Page
function AboutPage() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('revealed')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    const values = [
        { name: 'Innovation', desc: 'Pushing boundaries and creating cutting-edge solutions', icon: '💡' },
        { name: 'Excellence', desc: 'Delivering high-quality work with precision', icon: '⭐' },
        { name: 'Integrity', desc: 'Building trust through honesty and transparency', icon: '🤝' },
        { name: 'Collaboration', desc: 'Working together to achieve greater outcomes', icon: '🤝' }
    ];
    
    return (
        <div className="px-4 fade-in" style={{paddingTop: '140px', paddingBottom: '140px'}}>
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h2 className="font-bold mb-6 text-gradient" style={{letterSpacing: '0.15em', fontSize: '64px'}}>About M R Labs</h2>
                    <p className="max-w-4xl mx-auto" style={{color: '#FFD700', fontWeight: 300, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '28px'}}>Innovation Beyond Boundaries</p>
                </div>
                
                {/* Mission Section */}
                <div className="scroll-reveal card-hover glass-card rounded-3xl" style={{borderWidth: '2px', borderTopColor: '#FFD700', marginBottom: '80px'}}>
                    <div className="text-center">
                        <div className="icon-rotate text-5xl mb-6" style={{filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.6))', fontSize: '64px'}}>🎯</div>
                        <h3 className="font-bold mb-6 text-gradient" style={{letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '40px'}}>Our Mission</h3>
                        <p className="leading-relaxed max-w-4xl mx-auto" style={{color: '#e0e0e0', fontSize: '22px', fontWeight: 300, lineHeight: '1.8'}}>
                            To empower businesses with innovative technology solutions that drive growth and transformation
                        </p>
                    </div>
                </div>
                
                {/* Vision Section */}
                <div className="scroll-reveal card-hover glass-card rounded-3xl" style={{borderWidth: '2px', borderTopColor: '#D4AF37', marginBottom: '80px'}}>
                    <div className="text-center">
                        <div className="icon-rotate text-5xl mb-6" style={{filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.6))', fontSize: '64px'}}>🔮</div>
                        <h3 className="font-bold mb-6 text-gradient" style={{letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '40px'}}>Our Vision</h3>
                        <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto font-medium" style={{color: '#e0e0e0'}}>
                            To be the leading technology partner for companies seeking to leverage cutting-edge innovations
                        </p>
                    </div>
                </div>
                
                {/* Core Values Section */}
                <div className="mb-16">
                    <h3 className="font-bold text-center text-gradient" style={{letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '40px', marginBottom: '80px'}}>Our Core Values</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, i) => (
                            <div key={i} className={`scroll-reveal card-hover glass-card rounded-2xl transition-all duration-300`} style={{borderTopWidth: '3px', borderTopColor: '#FFD700', minHeight: '300px'}}>
                                <div className="text-center">
                                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 icon-rotate" style={{background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(212, 175, 55, 0.2))', border: '2px solid rgba(255, 215, 0, 0.4)', width: '100px', height: '100px'}}>
                                        <span className="text-4xl" style={{fontSize: '48px'}}>{value.icon}</span>
                                    </div>
                                    <h4 className="font-bold mb-3 text-gradient" style={{letterSpacing: '0.12em', fontSize: '24px'}}>{value.name}</h4>
                                    <p className="text-sm leading-relaxed" style={{color: '#e0e0e0'}}>{value.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Company Background */}
                <div className="scroll-reveal card-hover glass-card rounded-3xl" style={{borderWidth: '2px', marginTop: '80px'}}>
                    <h3 className="font-bold mb-8 text-gradient text-center" style={{letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '40px'}}>Who We Are</h3>
                    <div className="max-w-4xl mx-auto">
                        <p className="leading-relaxed mb-6" style={{color: '#e0e0e0', fontSize: '20px', lineHeight: '1.8'}}>
                            M R Labs is a cutting-edge technology company dedicated to pioneering innovative solutions in AI, web development, data analytics, cloud services, cybersecurity, and hardware-software project development.
                        </p>
                        <p className="leading-relaxed mb-6" style={{color: '#e0e0e0', fontSize: '20px', lineHeight: '1.8'}}>
                            With a team of talented professionals, we transform ideas into reality and help businesses thrive in the digital age.
                        </p>
                        <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
                            Our commitment to excellence, combined with our passion for innovation, makes us the ideal partner for organizations looking to embrace the future of technology.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Services Page
function ServicesPage() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('revealed')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    const services = [
        { name: 'Artificial Intelligence', desc: 'Advanced AI and machine learning solutions tailored to your business needs', icon: '🧠' },
        { name: 'Web Development', desc: 'Modern, responsive web applications built with the latest technologies', icon: '💻' },
        { name: 'Data Analytics', desc: 'Transform your data into actionable insights with powerful analytics', icon: '📊' },
        { name: 'Cloud Solutions', desc: 'Scalable cloud infrastructure and migration services', icon: '☁️' },
        { name: 'Cybersecurity', desc: 'Comprehensive security solutions to protect your digital assets', icon: '🛡️' },
        { name: 'Consulting', desc: 'Expert technology consulting to drive your digital transformation', icon: '💡' },
        { name: 'Hardware-Software Project Development', desc: 'Design and build integrated, cutting-edge projects combining hardware and software', icon: '⚡' }
    ];
    
    return (
        <div className="px-4 fade-in" style={{paddingTop: '140px', paddingBottom: '140px'}}>
            <div className="max-w-7xl mx-auto">
                <h2 className="font-bold text-center mb-4 text-gradient" style={{letterSpacing: '0.15em', fontSize: '56px'}}>Our Services</h2>
                <p className="text-center text-lg" style={{color: '#e0e0e0', fontSize: '20px', marginBottom: '80px'}}>Comprehensive technology solutions for modern businesses</p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, i) => (
                        <div key={i} className={`scroll-reveal card-hover glass-card rounded-2xl transition-all duration-300`} style={{borderTopWidth: '3px', borderTopColor: i % 2 === 0 ? '#FFD700' : '#D4AF37', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                            <div className="icon-rotate text-5xl mb-4" style={{filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))', fontSize: '56px'}}>{service.icon}</div>
                            <h3 className="font-bold mb-3 text-gradient" style={{letterSpacing: '0.12em', fontSize: '28px'}}>{service.name}</h3>
                            <p style={{color: '#e0e0e0', lineHeight: '1.8', fontSize: '18px', marginBottom: '20px'}}>{service.desc}</p>
                            <button onClick={attachRipple} className="btn-animate px-6 py-3 rounded-full font-semibold transition-colors gold-glow" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700', letterSpacing: '0.1em', fontSize: '16px'}}>Learn More</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Team Page
function TeamPage() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('revealed')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    const teamMembers = [
        { name: 'Suman Dhali', initials: 'SD', role: 'Team Member' },
        { name: 'Parag Roy', initials: 'PR', role: 'Team Member' },
        { name: 'Sagnik Paul', initials: 'SP', role: 'Team Member' }
    ];
    
    return (
        <div className="pt-24 px-4 pb-16 fade-in">
            <div className="max-w-7xl mx-auto">
                <h2 className="font-bold text-center mb-4 text-gradient" style={{letterSpacing: '0.15em', fontSize: '56px'}}>Meet Our Team</h2>
                <p className="text-center text-lg" style={{color: '#e0e0e0', fontSize: '20px', marginBottom: '80px'}}>The brilliant minds behind M R Labs</p>
                
                <div className="grid md:grid-cols-3 gap-10 mb-24">
                    {teamMembers.map((member, i) => (
                        <div key={i} className={`scroll-reveal card-hover glass-card rounded-2xl text-center transition-all duration-300`} style={{minHeight: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                            <div className="rounded-full flex items-center justify-center mx-auto mb-6 gold-glow icon-rotate" style={{background: 'linear-gradient(135deg, #FFD700, #D4AF37)', border: '4px solid rgba(255, 215, 0, 0.3)', width: '140px', height: '140px'}}>
                                <span className="font-bold" style={{color: '#050505', fontSize: '48px', letterSpacing: '0.1em'}}>{member.initials}</span>
                            </div>
                            <h3 className="font-bold mb-2 text-gradient" style={{letterSpacing: '0.12em', fontSize: '28px'}}>{member.name}</h3>
                            <p className="mb-4" style={{color: '#e0e0e0', fontSize: '18px'}}>{member.role}</p>
                            <div className="flex justify-center gap-2 mt-6">
                                <div className="w-2 h-2 rounded-full" style={{background: '#FFD700', boxShadow: '0 0 8px rgba(255, 215, 0, 0.6)'}}></div>
                                <div className="w-2 h-2 rounded-full" style={{background: '#D4AF37', boxShadow: '0 0 8px rgba(212, 175, 55, 0.6)'}}></div>
                                <div className="w-2 h-2 rounded-full" style={{background: '#FFD700', boxShadow: '0 0 8px rgba(255, 215, 0, 0.6)'}}></div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="max-w-2xl mx-auto">
                    <div className="scroll-reveal card-hover glass-card rounded-2xl text-center relative overflow-hidden transition-all duration-300" style={{borderWidth: '2px', borderColor: '#FFD700', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <div className="relative z-10">
                            <div className="icon-rotate mb-4" style={{filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8))', fontSize: '72px'}}>⭐</div>
                            <div className="px-6 py-2 rounded-full inline-block mb-4 font-semibold gold-glow" style={{background: 'linear-gradient(135deg, #FFD700, #D4AF37)', color: '#050505', fontSize: '14px', letterSpacing: '0.15em'}}>HONOURABLE MENTION</div>
                            <h3 className="font-bold mb-3 text-gradient" style={{letterSpacing: '0.15em', fontSize: '48px'}}>Resourceful</h3>
                            <p style={{color: '#e0e0e0', fontSize: '20px', lineHeight: '1.8'}}>Recognized for outstanding contributions and dedication to excellence</p>
                            <div className="flex justify-center gap-3 mt-6">
                                {[1, 2, 3, 4, 5].map((star) => <span key={star} className="text-2xl" style={{ color: '#FFD700', filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.6))' }}>★</span>)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Contact Page
function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState(false);
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('revealed')),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            // Simulate MongoDB save
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('Contact form submitted:', {
                ...formData,
                timestamp: new Date().toISOString(),
                database: MONGODB_CONFIG.database,
                collection: MONGODB_CONFIG.collection
            });
            
            setSuccessMessage(true);
            setTimeout(() => setSuccessMessage(false), 3000);
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error('Form submission error:', err);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <div className="pt-24 px-4 pb-16 fade-in">
            <div className="max-w-6xl mx-auto">
                <h2 className="font-bold text-center mb-4 text-gradient" style={{letterSpacing: '0.15em', fontSize: '56px'}}>Get In Touch</h2>
                <p className="text-center text-lg" style={{color: '#e0e0e0', fontSize: '20px', marginBottom: '80px'}}>Let's discuss how we can help transform your business</p>
                
                <div className="grid md:grid-cols-2 gap-10">
                    <div className="scroll-reveal glass-card rounded-2xl">
                        <h3 className="font-bold mb-6 text-gradient" style={{letterSpacing: '0.12em', fontSize: '32px'}}>Send us a message</h3>
                        
                        {successMessage && (
                            <div className="rounded-lg p-4 mb-6" style={{background: 'rgba(255, 215, 0, 0.15)', border: '1px solid rgba(255, 215, 0, 0.4)'}}>
                                <p className="font-medium" style={{color: '#FFD700'}}>✓ Message sent successfully!</p>
                            </div>
                        )}
                        
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} required disabled={isSubmitting} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="Your name" />
                            </div>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required disabled={isSubmitting} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="your@email.com" />
                            </div>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Subject</label>
                                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required disabled={isSubmitting} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="What's this about?" />
                            </div>
                            
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Message</label>
                                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" disabled={isSubmitting} className="input-glow w-full rounded-lg p-3 focus:outline-none resize-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="Tell us more..." />
                            </div>
                            
                            <button type="submit" onClick={attachRipple} disabled={isSubmitting} className="btn-animate w-full py-3 rounded-lg font-semibold transition-all gold-glow disabled:opacity-50 disabled:cursor-not-allowed" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700', letterSpacing: '0.1em', fontSize: '18px'}}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="scroll-reveal glass-card rounded-2xl" style={{marginBottom: '30px'}}>
                            <h3 className="font-bold mb-6 text-gradient" style={{letterSpacing: '0.12em', fontSize: '32px'}}>Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="icon-rotate mr-4" style={{filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.5))', fontSize: '32px'}}>📧</div>
                                    <div>
                                        <div className="font-semibold mb-1 text-gradient" style={{fontSize: '20px', letterSpacing: '0.05em'}}>Email</div>
                                        <a href="mailto:admin@rsciptv.site" target="_blank" rel="noopener noreferrer" style={{color: '#e0e0e0', fontSize: '18px'}} className="hover:text-gradient">admin@rsciptv.site</a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="icon-rotate mr-4" style={{filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.5))', fontSize: '32px'}}>📱</div>
                                    <div>
                                        <div className="font-semibold mb-1 text-gradient" style={{fontSize: '20px', letterSpacing: '0.05em'}}>Phone</div>
                                        <a href="tel:8697172806" target="_blank" rel="noopener noreferrer" style={{color: '#e0e0e0', fontSize: '18px'}} className="hover:text-gradient">8697172806</a>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="icon-rotate mr-4" style={{filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.5))', fontSize: '32px'}}>📍</div>
                                    <div>
                                        <div className="font-semibold mb-1 text-gradient" style={{fontSize: '20px', letterSpacing: '0.05em'}}>Address</div>
                                        <div style={{color: '#e0e0e0', fontSize: '18px'}}>Champadali, Barasat,<br />Kolkata - 700124</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="scroll-reveal glass-card rounded-2xl">
                            <h3 className="font-bold mb-4 text-gradient" style={{letterSpacing: '0.12em', fontSize: '24px'}}>Follow Us</h3>
                            <div className="flex space-x-4">
                                {['💼', '🐦', '📘', '📸'].map((icon, i) => (
                                    <button key={i} onClick={attachRipple} className="btn-animate gold-glow rounded-full flex items-center justify-center transition-colors" style={{background: 'rgba(255, 215, 0, 0.1)', border: '2px solid rgba(255, 215, 0, 0.4)', width: '60px', height: '60px', fontSize: '28px'}}>
                                        <span className="icon-rotate" style={{filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5)'}}>{icon}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Admin Login
function AdminLogin({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        setTimeout(() => {
            if (username === 'admin' && password === 'admin123') {
                adminAuth.isAuthenticated = true;
                adminAuth.username = username;
                onLogin();
            } else {
                setError('Invalid username or password');
            }
            setIsLoading(false);
        }, 500);
    };
    
    return (
        <div className="pt-24 px-4 pb-16 min-h-screen flex items-center justify-center fade-in">
            <div className="max-w-md w-full">
                <div className="glass-card p-8 rounded-2xl" style={{borderWidth: '2px'}}>
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold mb-2 text-gradient" style={{letterSpacing: '0.05em'}}>Admin Login</h2>
                        <p style={{color: '#e0e0e0'}}>Access the admin dashboard</p>
                    </div>
                    
                    {error && (
                        <div className="rounded-lg p-4 mb-6" style={{background: 'rgba(255, 84, 89, 0.15)', border: '1px solid rgba(255, 84, 89, 0.4)'}}>
                            <p className="font-medium" style={{color: '#ff5459'}}>⚠ {error}</p>
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Username</label>
                            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required disabled={isLoading} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="admin" />
                        </div>
                        
                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2" style={{color: '#FFD700'}}>Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} placeholder="••••••••" />
                        </div>
                        
                        <button type="submit" disabled={isLoading} className="w-full py-3 rounded-lg font-semibold transition-all gold-glow disabled:opacity-50 disabled:cursor-not-allowed" style={{background: 'transparent', border: '2px solid #FFD700', color: '#FFD700'}}>
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>
                    
                    <div className="mt-6 text-center text-sm" style={{color: '#D4AF37'}}>
                        <p>Test credentials: admin / admin123</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Admin Dashboard
function AdminDashboard({ onLogout }) {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    
    useEffect(() => {
        const fetchMessages = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const sampleMessages = [
                { _id: '1', name: 'John Doe', email: 'john@example.com', subject: 'Inquiry about AI Services', message: 'I would like to know more about your AI solutions.', createdAt: new Date().toISOString() },
                { _id: '2', name: 'Jane Smith', email: 'jane@example.com', subject: 'Web Development Project', message: 'We need a modern responsive website.', createdAt: new Date(Date.now() - 86400000).toISOString() },
                { _id: '3', name: 'Mike Johnson', email: 'mike@example.com', subject: 'Cloud Migration', message: 'Looking for cloud infrastructure assistance.', createdAt: new Date(Date.now() - 172800000).toISOString() }
            ];
            
            setMessages(sampleMessages);
            setIsLoading(false);
        };
        
        fetchMessages();
    }, []);
    
    const handleLogout = () => {
        adminAuth.isAuthenticated = false;
        adminAuth.username = null;
        onLogout();
    };
    
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };
    
    const filteredMessages = messages.filter(msg => 
        msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return (
        <div className="pt-24 px-4 pb-16 fade-in">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-4xl font-bold text-gradient" style={{letterSpacing: '0.05em'}}>Admin Dashboard</h2>
                        <p className="mt-2" style={{color: '#e0e0e0'}}>Welcome, <span style={{color: '#FFD700'}}>{adminAuth.username}</span></p>
                    </div>
                    <button onClick={handleLogout} className="btn-animate px-6 py-3 rounded-lg font-semibold transition-colors" style={{background: 'rgba(255, 84, 89, 0.2)', border: '2px solid rgba(255, 84, 89, 0.5)', color: '#ff5459'}}>Logout</button>
                </div>
                
                <div className="card-enter card-enter-1 glass-card p-6 rounded-2xl mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-gradient" style={{letterSpacing: '0.05em'}}>Total Messages</h3>
                            <p className="text-4xl font-bold mt-2" style={{color: '#FFD700'}}>{messages.length}</p>
                        </div>
                        <div className="text-6xl" style={{filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.6))'}}>📧</div>
                    </div>
                </div>
                
                <div className="card-enter card-enter-2 glass-card p-4 rounded-2xl mb-8">
                    <input type="text" placeholder="Search by name, email, or subject..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-glow w-full rounded-lg p-3 focus:outline-none" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)', color: '#ffffff'}} />
                </div>
                
                {isLoading ? (
                    <div className="glass-card p-12 rounded-2xl text-center">
                        <div className="text-4xl mb-4" style={{filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.6))'}}>⏳</div>
                        <p className="text-xl" style={{color: '#e0e0e0'}}>Loading messages...</p>
                    </div>
                ) : filteredMessages.length === 0 ? (
                    <div className="glass-card p-12 rounded-2xl text-center">
                        <div className="text-4xl mb-4" style={{filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.6))'}}>📭</div>
                        <p className="text-xl" style={{color: '#e0e0e0'}}>{searchTerm ? 'No messages match your search' : 'No messages yet'}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredMessages.map((msg, i) => (
                            <div key={msg._id} className={`card-hover card-enter card-enter-${i + 1} glass-card p-6 rounded-2xl transition-all duration-300`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gradient mb-1" style={{letterSpacing: '0.05em'}}>{msg.name}</h3>
                                        <p className="text-sm" style={{color: '#D4AF37'}}>{msg.email}</p>
                                    </div>
                                    <div className="text-sm" style={{color: '#e0e0e0'}}>{formatDate(msg.createdAt)}</div>
                                </div>
                                <div className="rounded-lg p-4 mb-3" style={{background: 'rgba(255, 215, 0, 0.1)', border: '2px solid rgba(255, 215, 0, 0.3)'}}>
                                    <p className="font-semibold mb-2" style={{color: '#FFD700'}}>Subject:</p>
                                    <p style={{color: '#e0e0e0'}}>{msg.subject}</p>
                                </div>
                                <div className="rounded-lg p-4" style={{background: 'rgba(0, 0, 0, 0.5)', border: '2px solid rgba(255, 215, 0, 0.3)'}}>
                                    <p className="font-semibold mb-2" style={{color: '#FFD700'}}>Message:</p>
                                    <p className="whitespace-pre-wrap" style={{color: '#e0e0e0'}}>{msg.message}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// Main App
function App() {
    const [currentPage, setCurrentPage] = useState('Home');
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    
    useEffect(() => {
        setIsAdminAuthenticated(adminAuth.isAuthenticated);
    }, [currentPage]);
    
    const handleAdminLogin = () => {
        setIsAdminAuthenticated(true);
        setCurrentPage('AdminDashboard');
    };
    
    const handleAdminLogout = () => {
        setIsAdminAuthenticated(false);
        setCurrentPage('Home');
    };
    
    useEffect(() => {
        if (currentPage === 'AdminDashboard' && !adminAuth.isAuthenticated) {
            setCurrentPage('AdminLogin');
        }
    }, [currentPage]);
    
    return (
        <div className="min-h-screen">
            <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
            
            <main key={currentPage}>
                {currentPage === 'Home' && <HomePage setCurrentPage={setCurrentPage} />}
                {currentPage === 'Tools' && <ToolsPage />}
                {currentPage === 'About' && <AboutPage />}
                {currentPage === 'Team' && <TeamPage />}
                {currentPage === 'Services' && <ServicesPage />}
                {currentPage === 'Contact' && <ContactPage />}
                {currentPage === 'AdminLogin' && <AdminLogin onLogin={handleAdminLogin} />}
                {currentPage === 'AdminDashboard' && <AdminDashboard onLogout={handleAdminLogout} />}
            </main>
            
            <footer className="py-8 px-4 mt-20" style={{background: '#0a0a0a', borderTop: '1px solid rgba(255, 215, 0, 0.3)'}}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col items-center gap-4">
                        <h2 className="text-2xl font-bold text-gradient">M R Labs</h2>
                        <p className="text-center" style={{color: '#e0e0e0'}}>© 2025 M R Labs. All rights reserved. Innovation Beyond Boundaries.</p>
                        <button onClick={() => setCurrentPage('AdminLogin')} className="text-xs transition-colors" style={{color: '#D4AF37'}} onMouseEnter={(e) => e.target.style.color = '#FFD700'} onMouseLeave={(e) => e.target.style.color = '#D4AF37'}>Admin Access</button>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);