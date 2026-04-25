const Body = ({ data }) => {
  console.log(data[1]);

  return (
    <>
      <p>Body Component</p>
      <ul>
        {
            data.map((language, index) => (
                <li key={index}>{language}</li>
              ))
        }
      </ul>
    </>
  );
};

export default Body;
