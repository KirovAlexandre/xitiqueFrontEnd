import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";
import { useState } from "react";
import logo from "../../assets/xitique_.png"

export default function Sidebar() {

  const [openContribuicoes, setOpenContribuicoes] = useState(false);
  const [openGrupo, setOpenGrupo] = useState(false);
  const [openLevantamento, setOpenLevantamento] = useState(false);
  const [openPlaneamento, setOpenPlaneamento] = useState(false);
  const [openRelatorio, setOpenRelatorio] = useState(false);


  return (
    <nav className={styles.sidebar}>
      {/* Logo no topo */}
      <div className={styles.logo}>
        <img src={logo} alt="Logo XitiquePro" style={{ width: "120px" }} />
      </div>
      <ul className={styles.menu}>
        <li>
          <NavLink to="/home" activeclassname={styles.active}>
            Dashboard
          </NavLink>
        </li>


        <li
          className={`pc-item pc-hasmenu ${openGrupo ? "active" : ""
            }`}
        >
          <a
            href="#!"
            onClick={() => setOpenGrupo(!openGrupo)}
          >
            <span className="pc-mtext">Grupos</span>
            <span className="pc-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: openGrupo
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>

          {/* Submenu */}
          <ul
            style={{
              display: openGrupo ? "block" : "none",
            }}
          >
            <li>
              <NavLink to="/createGroup" activeclassname={styles.active}>
                Criar
              </NavLink>{/*Ver Meus Grupos*/}
            </li>
            <li>
              <NavLink to="/listGroup" activeclassname={styles.active}>
                Entrar
              </NavLink>
            </li>
            <li>
              <NavLink to="/home">
            Ver Meus Grupos
              </NavLink>
            </li>
          </ul>
        </li>

        <li
          className={`pc-item pc-hasmenu ${openContribuicoes ? "active" : ""
            }`}
        >
          <a
            href="#!"
            onClick={() => setOpenContribuicoes(!openContribuicoes)}
          >
            <span className="pc-mtext">Contribuições</span>
            <span className="pc-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: openContribuicoes
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>

          {/* Submenu */}
          <ul
            style={{
              display: openContribuicoes ? "block" : "none",
            }}
          >
            <li>
              <NavLink to="/perfil" activeclassname={styles.active}>
                Histórico de pagamentos
              </NavLink>
            </li>
            <li>
              <NavLink to="/home" activeclassname={styles.active}>
              Status de contribuições
              </NavLink>
            </li>
          </ul>
        </li>
        <li
          className={`pc-item pc-hasmenu ${openContribuicoes ? "active" : ""
            }`}
        >
          <a
            href="#!"
            onClick={() => setOpenLevantamento(!openLevantamento)}
          >
            <span className="pc-mtext">Levantamentos</span>
            <span className="pc-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: openLevantamento
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>

          {/* Submenu */}
          <ul
            style={{
              display: openLevantamento ? "block" : "none",
            }}
          >
            <li>
              <NavLink to="/perfil" activeclassname={styles.active}>
                Histórico de levantamentos
              </NavLink>
            </li>
            <li>
              <NavLink to="/home" activeclassname={styles.active}>
              Próximas datas previstas
              </NavLink>
            </li>
          </ul>
        </li>
        <li
          className={`pc-item pc-hasmenu ${openContribuicoes ? "active" : ""
            }`}
        >
          <a
            href="#!"
            onClick={() => setOpenPlaneamento(!openPlaneamento)}
          >
            <span className="pc-mtext">Planeamento de Gastos</span>
            <span className="pc-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: openPlaneamento
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </a>

          {/* Submenu */}
          <ul
            style={{
              display: openPlaneamento ? "block" : "none",
            }}
          >
            <li>
              <NavLink to="/perfil" activeclassname={styles.active}>
                Criar
              </NavLink>
            </li>
            <li>
              <NavLink to="/home" activeclassname={styles.active}>
              Status das Despesa
              </NavLink>
            </li>
          </ul>
        </li>
         <li>
          <NavLink to="/perfil" activeclassname={styles.active}>
            Relatório
          </NavLink>
        </li>
        <li>
          <NavLink to="/perfil" activeclassname={styles.active}>
            Sobre
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
