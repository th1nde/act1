

const ContainerHeader = ({ content, imageHeader, alt }) => {
  return (
    <div>
      <p>{content}</p>
      <img src={imageHeader} alt={alt} />
    </div>
  );
};

export default ContainerHeader;
