import React, { useState, useEffect } from 'react'

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0)
  const [currentFeature, setCurrentFeature] = useState(0)
  
  const features = [
    { icon: '🎓', text: 'Bienvenido a la escuela del futuro', color: '#FF6B6B' },
    { icon: '💻', text: 'Explora salones de desarrollo', color: '#4ECDC4' },
    { icon: '👥', text: 'Conecta con otros programadores', color: '#45B7D1' },
    { icon: '🔮', text: 'Vive la programación en realidad virtual', color: '#96CEB4' }
  ]

  useEffect(() => {
    // Simular progreso de carga
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 200)

    // Rotar características
    const featureInterval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % features.length)
    }, 3000)

    return () => {
      clearInterval(progressInterval)
      clearInterval(featureInterval)
    }
  }, [])

  const styles = {
    loadingScreen: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflow: 'hidden',
      zIndex: 9999,
    },
    backgroundGradient: {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
      animation: 'gradientShift 8s ease-in-out infinite',
    },
    content: {
      position: 'relative' as const,
      zIndex: 2,
      textAlign: 'center' as const,
      maxWidth: '600px',
      padding: '2rem',
    },
    header: {
      marginBottom: '3rem',
    },
    logoContainer: {
      position: 'relative' as const,
      display: 'inline-block',
      marginBottom: '1.5rem',
    },
    rocket: {
      fontSize: '4rem',
      animation: 'rocketFloat 3s ease-in-out infinite',
      filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))',
    },
    logoGlow: {
      position: 'absolute' as const,
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '120px',
      height: '120px',
      background: 'radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, transparent 70%)',
      borderRadius: '50%',
      animation: 'glowPulse 2s ease-in-out infinite',
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 700,
      margin: '0 0 0.5rem 0',
      background: 'linear-gradient(45deg, #fff, #e0e7ff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textShadow: '0 0 30px rgba(255, 255, 255, 0.3)',
      animation: 'titleGlow 2s ease-in-out infinite',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#e0e7ff',
      margin: 0,
      opacity: 0.9,
      animation: 'subtitleFade 2s ease-in-out infinite',
    },
    progressContainer: {
      margin: '2rem 0',
      width: '100%',
      maxWidth: '400px',
    },
    progressBar: {
      width: '100%',
      height: '8px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '4px',
      overflow: 'hidden',
      position: 'relative' as const,
      boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)',
    },
    progressFill: {
      height: '100%',
      background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
      borderRadius: '4px',
      transition: 'width 0.3s ease',
      position: 'relative' as const,
      overflow: 'hidden',
      width: `${Math.min(progress, 100)}%`,
    },
    progressText: {
      marginTop: '0.5rem',
      fontSize: '0.9rem',
      color: '#e0e7ff',
      fontWeight: 500,
    },
    featuresContainer: {
      margin: '2rem 0',
      minHeight: '80px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    featureCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '1.5rem 2rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      animation: 'cardFloat 0.6s ease-out',
    },
    featureIcon: {
      fontSize: '2.5rem',
      marginBottom: '0.5rem',
      display: 'block',
      filter: 'drop-shadow(0 0 10px currentColor)',
      color: features[currentFeature].color,
    },
    featureText: {
      fontSize: '1.1rem',
      margin: 0,
      color: '#fff',
      fontWeight: 500,
    },
    loadingIndicators: {
      display: 'flex',
      gap: '0.5rem',
      margin: '2rem 0',
    },
    dot: {
      width: '12px',
      height: '12px',
      background: '#4facfe',
      borderRadius: '50%',
      animation: 'dotPulse 1.4s ease-in-out infinite both',
    },
    copyright: {
      position: 'absolute' as const,
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      textAlign: 'center' as const,
      zIndex: 2,
    },
    copyrightText: {
      margin: 0,
      fontSize: '0.9rem',
      color: 'rgba(255, 255, 255, 0.7)',
      fontWeight: 400,
    },
  }

  return (
    <div style={styles.loadingScreen}>
      {/* Fondo con gradiente animado */}
      <div style={styles.backgroundGradient}></div>
      
      {/* Contenido principal */}
      <div style={styles.content}>
        {/* Header con logo y título */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <div style={styles.rocket}>🚀</div>
            <div style={styles.logoGlow}></div>
          </div>
          <h1 style={styles.title}>Escuela de Programación VR</h1>
          <p style={styles.subtitle}>Preparando tu experiencia inmersiva...</p>
        </div>

        {/* Barra de progreso */}
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div style={styles.progressFill}></div>
          </div>
          <div style={styles.progressText}>{Math.round(progress)}%</div>
        </div>

        {/* Características rotativas */}
        <div style={styles.featuresContainer}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>
              {features[currentFeature].icon}
            </div>
            <p style={styles.featureText}>{features[currentFeature].text}</p>
          </div>
        </div>

        {/* Indicadores de carga */}
        <div style={styles.loadingIndicators}>
          <div style={styles.dot}></div>
          <div style={styles.dot}></div>
          <div style={styles.dot}></div>
        </div>
      </div>

      {/* Copyright */}
      <div style={styles.copyright}>
        <p style={styles.copyrightText}>© 2025 Brandon Pérez R. Todos los derechos reservados.</p>
      </div>

      <style>{`
        @keyframes gradientShift {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(1deg); }
        }

        @keyframes rocketFloat {
          0%, 100% { transform: translateY(0px) rotate(-5deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes titleGlow {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }

        @keyframes subtitleFade {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }

        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        @keyframes cardFloat {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dotPulse {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .progress-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          animation: shimmer 2s infinite;
        }

        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }
        .dot:nth-child(3) { animation-delay: 0s; }

        @media (max-width: 768px) {
          .content {
            padding: 1rem;
          }
          
          .title {
            font-size: 2rem;
          }
          
          .rocket {
            font-size: 3rem;
          }
          
          .feature-card {
            padding: 1rem 1.5rem;
          }
          
          .feature-text {
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .title {
            font-size: 1.8rem;
          }
          
          .subtitle {
            font-size: 1rem;
          }
          
          .rocket {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  )
}

export default LoadingScreen
