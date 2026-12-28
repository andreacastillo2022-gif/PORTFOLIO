import './home.css';
import "./navbar.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {FileFind3,Msnp32FolderIcon,Awfxcg321304} from "@react95/icons";
import Projects from "./Proyectos.jsx";
import './tarjeta.css';
import Sobremi from "./sobremi.jsx";
import Contacto from "./contacto.jsx";
import Intro from "./intro.jsx";


function Home() {

  // ESTADOS DE LAS VENTANAS
  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [IntroOpen, setIntroOpen] = useState(true);


  // POSICIÓN DE PROYECTOS
  const [projectsPosition, setProjectsPosition] = useState({
    x: 350,
    y: 120
  });

  const [projectsDragging, setProjectsDragging] = useState(false);

  const [projectsOffset, setProjectsOffset] = useState({
    x: 0,
    y: 0
  });

  // POSICIÓN DE SOBRE MÍ
  const [position, setPosition] = useState({
    x: 250,
    y: 80
  });

  const [dragging, setDragging] = useState(false);

  const [offset, setOffset] = useState({
    x: 0,
    y: 0
  });

  // POSICIÓN DE CONTACTO
  const [contactPosition, setContactPosition] = useState({
    x: 450,
    y: 150
  });

  const [contactDragging, setContactDragging] = useState(false);

  const [contactOffset, setContactOffset] = useState({
    x: 0,
    y: 0
  });

  // POSICIÓN DE INTRO

  const [introPosition, setIntroPosition] = useState({
    x: 450,
    y: 150
  });

  const [introDragging, setIntroDragging] = useState(false);

  const [introOffset, setIntroOffset] = useState({
    x: 0,
    y: 0
  });

  const limitarPosicion = (x, y, ancho, alto) => {
  const maxX = Math.max(0, 1500 - ancho);
  const maxY = Math.max(0, 1500 - alto);

  return {
    x: Math.max(0, Math.min(x, maxX)),
    y: Math.max(0, Math.min(y, maxY))
  };
};

  // MOVIMIENTO DE LAS VENTANAS
  useEffect(() => {

    const handleMouseMove = (e) => {

      if (dragging) {
        const nuevaPosicion = limitarPosicion(
          e.clientX - offset.x,
          e.clientY - offset.y,
          1000,
          800
        );
        setPosition(nuevaPosicion);
      }

      if (projectsDragging) {
        const nuevaPosicion = limitarPosicion(
          e.clientX - projectsOffset.x,
          e.clientY - projectsOffset.y,
          1000,
          800
        );
        setProjectsPosition(nuevaPosicion);
      }

      if (contactDragging) {
        const nuevaPosicion = limitarPosicion(
          e.clientX - contactOffset.x,
          e.clientY - contactOffset.y,
          1000,
          800
        );
        setContactPosition(nuevaPosicion);
      }

      if (introDragging) {
        const nuevaPosicion = limitarPosicion(
          e.clientX - introOffset.x,
          e.clientY - introOffset.y,
          1000,
          800
        );
        setIntroPosition(nuevaPosicion);
      }

    };

    const handleMouseUp = () => {
      setDragging(false);
      setProjectsDragging(false);
      setContactDragging(false);
      setIntroDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

  }, [
    dragging,
    offset,
    projectsDragging,
    projectsOffset,
    contactDragging,
    contactOffset,
    introDragging,
    introOffset
  ]);


return (
 <div className="desktop-contenedor">
    <main className="desktop">

      {/* ICONOS DEL ESCRITORIO */}
      <div className="desktop-icons">

        <button
          className="desktop-icon"
          onClick={() => setProjectsOpen(true)}
        >
          <Msnp32FolderIcon variant="32x32_4" />
          <span>Proyectos</span>
        </button>

        <Link className="desktop-icon" to="/projects">
          <FileFind3 variant="32x32_4" />
          <span>Certificados</span>
        </Link>

        <button
          className="desktop-icon"
          onClick={() => setContactOpen(true)}
        >
          <Awfxcg321304 variant="32x32_4" />
          <span>Contacto</span>
        </button>

        <button
          className="desktop-icon"
          onClick={() => setAboutOpen(true)}
        >
          <Awfxcg321304 variant="32x32_4" />
          <span>Sobre Mí</span>
        </button>

        <button
          className="desktop-icon"
          onClick={() => setIntroOpen(true)}
        >
          <Awfxcg321304 variant="32x32_4" />
          <span>Intro</span>
        </button>

      </div>


      
        {/* ================================= */}
      {/* VENTANA INTRO */}
      {/* ================================= */}

      {IntroOpen && (

        <div
          className="window intro-window"
          style={{
            left: `${introPosition.x}px`,
            top: `${introPosition.y}px`
          }}>

          <div
            className="window-titlebar"
            onMouseDown={(e) => {

              setIntroDragging(true);
              setIntroOffset({
                x: e.clientX - introPosition.x,
                y: e.clientY - introPosition.y
              });

            }}>

            <span>✉ Intro</span>

            {/*botones de ventana*/}
            <div className="window-buttons">
              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setIntroOpen(false)}>_</button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setIntroOpen(false)}
              >□</button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setIntroOpen(false)}>×</button>
            </div>

          </div>

          <div className="intro-content">
            <Intro /> {/*intro jsx aparte*/}
          </div>

        </div>)}


      {/* ================================= */}
      {/* VENTANA SOBRE MÍ */}
      {/* ================================= */}

      {aboutOpen && (

        <div
          className="window about-window"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`
          }}
        >

          {/* BARRA SUPERIOR */}
          <div
            className="window-titlebar"
            onMouseDown={(e) => {
              setDragging(true);
              setOffset({
                x: e.clientX - position.x,
                y: e.clientY - position.y
              });

            }}>

            <span>👤 Sobre mí</span>

            <div className="window-buttons">
              <button onMouseDown={(e) => e.stopPropagation()}>_</button>
              <button onMouseDown={(e) => e.stopPropagation()}>□</button>
              <button onMouseDown={(e) => e.stopPropagation()} onClick={() => setAboutOpen(false)}>×</button>
            </div>
          </div>

          <div>
            <Sobremi />
          </div>

        </div>

      )}



      {/* ================================= */}
      {/* VENTANA PROYECTOS */}
      {/* ================================= */}

      {projectsOpen && (

        <div
          className="projects-window"
          style={{
            left: `${projectsPosition.x}px`,
            top: `${projectsPosition.y}px`
          }}
        >

          <div
            className="window-titlebar"
            onMouseDown={(e) => {

              setProjectsDragging(true);

              setProjectsOffset({
                x: e.clientX - projectsPosition.x,
                y: e.clientY - projectsPosition.y
              });

            }}
          >

            <span>📁 Proyectos</span>

            <div className="window-buttons">

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setProjectsOpen(false)}
              >
                _
              </button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setProjectsOpen(false)}
              >
                □
              </button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setProjectsOpen(false)}
              >
                ×
              </button>

            </div>

          </div>

          <div className="projects-content">
            <Projects />
          </div>

        </div>

      )}


      {/* ================================= */}
      {/* VENTANA CONTACTO */}
      {/* ================================= */}

      {contactOpen && (

        <div
          className="contact-window"
          style={{
            left: `${contactPosition.x}px`,
            top: `${contactPosition.y}px`
          }}
        >

          <div
            className="window-titlebar"
            onMouseDown={(e) => {

              setContactDragging(true);

              setContactOffset({
                x: e.clientX - contactPosition.x,
                y: e.clientY - contactPosition.y
              });

            }}
          >

            <span>✉ Contacto</span>

            <div className="window-buttons">

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setContactOpen(false)}
              >
                _
              </button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setContactOpen(false)}
              >
                □
              </button>

              <button
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setContactOpen(false)}
              >
                ×
              </button>

            </div>

          </div>

          <div className="contact-content">
            <Contacto />
          </div>

        </div>

      )}


      {/* BANNERS DINAMICOS */}

      <div className="banners-home">

        <div className="banners-loop">

          <div className="banners-grupo">
              <img src="./src/assets/bannershome/frames.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/friends.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/jojos.gif" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/liveforever.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/luigi.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/makeawebsite.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/monitor.webp" alt="" loading="eager"/>
         {/*<img src="./src/assets/bannershome/pajaro.webp" alt="" />*/}
              <img src="./src/assets/bannershome/webdesign.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/stylesheetsbanner.webp" alt="" loading="eager"/>
          </div>
          
          <div className="banners-grupo" aria-hidden="true">
              <img src="./src/assets/bannershome/frames.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/friends.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/jojos.gif" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/liveforever.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/luigi.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/makeawebsite.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/monitor.webp" alt="" loading="eager"/>
         {/*<img src="./src/assets/bannershome/pajaro.webp" alt="" />*/}
              <img src="./src/assets/bannershome/webdesign.webp" alt="" loading="eager"/>
              <img src="./src/assets/bannershome/stylesheetsbanner.webp" alt="" loading="eager"/>
             </div>
          </div>
      </div>

      {/* ================================= */}
      {/* BARRA DE TAREAS */}
      {/* ================================= */}

      <div className="taskbar">

        <button className="start-button">
          🪟 Start
        </button>

        <div className="taskbar-time">
          21:00
        </div>

      </div>

    </main>

  </div> 

  );

}

export default Home;
