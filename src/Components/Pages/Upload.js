import { useState } from "react";

import axios from "axios";

const UploadImage = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  const types = ["image/png", "image/jpeg"];

  const changeHandler = (e) => {
    let selected = e.target.files[0];
    console.log(selected);

    if (selected && types.includes(selected.type)) {
      setFile(selected);
      setError("");
    } else {
      setFile(null);
      setError("Please select an image file (png or jpeg)");
    }
  };

  const uploadFile = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", file);

    console.log(formData);

    // axios
    //   .post("http://localhost:4000/api/upload", formData, {
    //     headers: {
    //       "Content-Type": "multipart/form-data",
    //     },
    //   })
    //   .then((res) => {
    //     console.log(res);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });

    const uploadData = await axios
      .post("http://localhost:4000/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      const response = uploadData.data

      alert(response.message);
      
  };

  return (
    <>
      <h1>Upload Image</h1>
      <form onSubmit={uploadFile}>
        <label>
          <input type="file" onChange={changeHandler} />
          <span>+</span>
        </label>

        <button type="submit">Upload</button>
        <div className="output">
          {error && <div className="error">{error}</div>}
          {file && <div>{file.name}</div>}
        </div>
      </form>
    </>
  );
};

export default UploadImage;
