import React from 'react'
// import Layout from '../components/Layout' 


const Pagenotfound = () => {

  const styles = {
    container: {
      maxWidth: "600px",
      padding: "20px",
      background: "white",
      boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
      borderRadius: "5px",
      textAlign: "center",
    },
    body: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4f4f4",
      color: "#333",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
    },
    heading: {
      fontSize: "80px",
      color: "#e74c3c",
    },
    paragraph: {
      fontSize: "20px",
      margin: "10px 0",
    },
    link: {
      textDecoration: "none",
      color: "#3498db",
      fontSize: "18px",
      fontWeight: "bold",
    },
  };
  return ( 
    <div style={styles.body}>
    <div style={styles.container}>
      <h1 style={styles.heading}>404</h1>
      <p style={styles.paragraph}>Oops! Page Not Found.</p>
      <p style={styles.paragraph}>The page you are looking for does not exist.</p>
      <a href="/" style={styles.link}>Go Back Home</a>
    </div>
  </div>
  )
}

export default Pagenotfound