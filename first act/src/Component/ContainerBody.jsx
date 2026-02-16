const ContainerBody = ({ texte1, imageBody1, alt1, texte2, imageBody2, alt2 }) => {
  return (
    <div>
      <p>{texte1}</p>
      <img src={imageBody1} alt1={alt1} />
    
		<p>{texte2}</p>
		<img src={imageBody2} alt2={alt2} />
	</div>
  );
};

export default ContainerBody;
