import ContainerHeader from './Component/ContainerHeader';
import ContainerBody from './Component/ContainerBody';
import './App.css';

function App() {
 
  return (
    <>        
      <ContainerHeader
        content="Texte d'exemple avant l'image"
        imageHeader="./image-header.jpg"
        alt="La photo pour le header"
      />

    
      <ContainerBody 
        texte1="Texte du body 1"
        imageBody1="./image-graphic-design.jpg"
        alt1="premiere Photo du body "
      />
      <ContainerBody
        texte2="Texte du body 2"
        imageBody2="./image-transform.jpg"
        alt2="deuxieme photo du body"
      />
  </>


      
      
    
  )
}

export default App
