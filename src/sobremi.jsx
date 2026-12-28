import YoutubePlayer from "./componentes/canciones.jsx";
import personaje from "./assets/bububufanda.gif";
import './home.css';
import PixelPhoto from "./PixelPhoto";
import andrea from "./assets/andreapixel.jpg";
import { useState } from "react";

{/* INTERIOR DE SOBRE MÍ */}
function Sobremi(){     

const [aboutSection, setAboutSection] = useState("presentacion");

return (

<div className="about-layout">

{/* Menu lateral del sobre mi */}
    <aside className="about-menu">
            <h4>PERSONAL</h4>

            <button
                className={
                  aboutSection === "presentacion"
                    ? "selected"
                    : ""}
                onClick={() => setAboutSection("presentacion")}>🧸 Presentación</button>

            <button
                className={
                  aboutSection === "Biblioteca"
                    ? "selected"
                    : ""}
                onClick={() => setAboutSection("Biblioteca")}>📚 Mi biblioteca</button>

            <button
                className={
                  aboutSection === "Hobbies"
                    ? "selected"
                    : ""}onClick={() => setAboutSection("Hobbies")}>🕶️ Hobbies</button>

              <button
                className={
                  aboutSection === "playlists"
                    ? "selected"
                    : ""} onClick={() => setAboutSection("playlists")}>🎧 Playlists</button>
              
              <button
                className={
                  aboutSection === "playlists"
                    ? "selected"
                    : ""} onClick={() => setAboutSection("playlists")}> 🎬 Peliculas</button>

              
        <h4>PROFESIONAL</h4>

              <button
                className={
                  aboutSection === "formación"
                    ? "selected"
                    : ""} onClick={() => setAboutSection("formacion")}>✎ Formación</button>

              <button
                className={
                  aboutSection === "habilidades"
                    ? "selected"
                    : ""} onClick={() => setAboutSection("habilidades")}>🧠 Habilidades</button>

              <button
                className={
                  aboutSection === "experiencia"
                    ? "selected"
                    : ""} onClick={() => setAboutSection("experiencia")}>💼 Experiencia</button>
   </aside>


            {/* CONTENIDO DEL ABOUT ME */}
    <div className="about-content">


              {/* PRESENTACIÓN */}
              {aboutSection === "presentacion" && (

                <>

                  <h2>Hola! <img className="webpagestampa" src="./src/assets/blinkies/mywebpage.webp" alt="computer" /></h2>
                  
                  <span className="tag">
                    SOBRE MÍ
                  </span>

                <div className="about-presentation">

                    <div className="presentation-text">

                      <p>
                        Empecé en el desarrollo web en 2025,
                        me apasiona la programación y aprender nuevas tecnologías. 
                        Creé mi web personal porque me divierte codear, en otra vida estaría haciendo un proyecto nuevo cada semana (╥﹏╥).
                      </p>

                      <p>
                        Aunque actualmente sí estoy trabajando en proyectos
                        personales para mi sección deportfolio durante mi tiempo libre. Esta página se actuliza constantemente (ㆆ_ㆆ),
                        no solo funciona como mi carta de presentación, sino también donde hablo de varias cosas!
                      </p>

                      <p>
                        Tengo muchos intereses y hobbies de los que necesito hablar (ง︡'-'︠)ง
                        Peliculas, canciones, libros, arte, videojuegos, en mi espacio personal voy a comentar todo eso y más.

                      </p>

                      <p>
                        ¡Espero que disfrutes tu visita!
                      </p>

                    </div>

                     <div className="presentation-photo">
                       <PixelPhoto
                        src={andrea}
                        pixelSize={12}
                        className="my-pixel-photo"/>
                     </div>
                
                </div>
                </>

              )}


              {/* MI HISTORIA */}
              {aboutSection === "historia" && (

                <>

                  <h2>Mi historia ✿</h2>

                  <span className="tag">
                    MI RECORRIDO
                  </span>

                  <p>
                    Acá voy a contar cómo comenzó mi camino
                    en el desarrollo web, qué me motivó a
                    aprender programación y cómo fui
                    descubriendo nuevas tecnologías.
                  </p>

                </>

              )}


              {/* INTERESES */}
              {aboutSection === "intereses" && (

                <>

                  <h2>Mis intereses ★</h2>

                  <span className="tag">
                    COSAS QUE ME GUSTAN
                  </span>

                  <p>
                    Mis gustos, inspiraciones y todas esas
                    cosas que forman parte de mí.
                  </p>

                </>

              )}


              {/* HOBBIES */}
              {aboutSection === "hobbies" && (

                <>

                  <h2>Mis hobbies ♫</h2>

                  <span className="tag">
                    TIEMPO LIBRE
                  </span>

                  <p>
                    Mis pasatiempos, actividades favoritas
                    y cosas que disfruto hacer.
                  </p>

                </>

              )}


              {/* FORMACIÓN */}
              {aboutSection === "formacion" && (

                <>

                  <h2>Mi formación ✎</h2>

                  <span className="tag">
                    ESTUDIOS
                  </span>

                  <p>
                    Acá voy a organizar mis estudios,
                    cursos, diplomaturas y certificaciones.
                  </p>

                </>

              )}


              {/* HABILIDADES */}
              {aboutSection === "habilidades" && (

                <>

                  <h2>Mis habilidades ☆</h2>

                  <span className="tag">
                    TECNOLOGÍAS
                  </span>

                  <p>
                    Acá voy a mostrar las herramientas,
                    lenguajes y tecnologías que utilizo
                    en mis proyectos.
                  </p>

                </>

              )}

            </div>

            <aside className="about-sidebar">
              <div className="music-player">
                <YoutubePlayer />
              </div>

              <div className="estampas">
              <img src= "./src/assets/blinkies/pim.png" alt="Pim" />
              <img src= "./src/assets/blinkies/isupport.gif" alt="I Support" />
              <img src= "./src/assets/blinkies/aliens.png" alt="Aliens" />
              <img src= "./src/assets/blinkies/ositos.webp" alt="Ositos" />
              <img src= "./src/assets/blinkies/computer.webp" alt="my web" />
              <img src= "./src/assets/blinkies/patricio.png" alt="patricio" />
              <img src= "./src/assets/blinkies/silly.png" alt="silly" />
              <img src= "./src/assets/blinkies/simpsons.gif" alt="simpsons" />
              </div>

            </aside>
          <img src={personaje} className="window-character" alt="Personaje decorativo"/>

        </div>)
    
    }

export default Sobremi;