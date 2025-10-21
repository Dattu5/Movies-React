 import React from "react";
import { useNavigate } from "react-router-dom";
 export default function Home() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/main");  
  };

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
        textAlign: "center",
      }}
    >
      
      <div
        style={{
          backgroundImage: "url(movies.jpg)",  
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: "100%",
          zIndex: 0,
          opacity: 0.4, 
        }}
      ></div>

      
      <div style={{ position: "relative", zIndex: 1 }}>
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "20px",
            textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          Dive into the world of movies
        </h1>
        <button
          onClick={handleExplore}
          style={{
            padding: "12px 80px",
            fontSize: "1.2rem",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            color: "#fff",
            border: "2px solid white",
            borderRadius: "8px",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.4)")
          }
          onMouseOut={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.2)")
          }
        >
          Explore
        </button>
      </div>
    </div>
  );
}
