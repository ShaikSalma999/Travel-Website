import React, {useRef, useState} from 'react'
import "./UseRefEx.css";

export default function UseRefEx() {
    const fileInputRef = useRef();
    const[image, setImage] = useState();
    const handleImageChange = (event)=>{
        const file = event.target.files[0];
        if(file){
            const imageURL = URL.createObjectURL(file);
            setImage(imageURL);
        }
    };
    const openFilePicker = ()=>{
      fileInputRef.current.click();
    }
  return (
    <div className='container'>
        <h1>Image Upload & Preview</h1>
        <div className="image-container">
            {image?(
                <img src = {image} alt = "Preview" className="preview-image"/>
            ):(
                <p>No Image Selected</p>
            )}
        </div>
      <input type="file" 
      accept = "image/*"
      ref = {fileInputRef}
      onChange={handleImageChange}
      style={{dislpay: "none"}}
      />
      <button onClick={openFilePicker}
        className="Upload-btn">
            Upload Image....
      </button>
    </div>
  )
}
