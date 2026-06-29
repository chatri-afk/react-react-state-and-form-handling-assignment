import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!name.trim()) {
      tempErrors.name = "Name is required.";
      isValid = false;
    }
    if (!image.trim()) {
      tempErrors.image = "Image URL is required.";
      isValid = false;
    }
    if (!price.trim()) {
      tempErrors.price = "Price is required.";
      isValid = false;
    } else if (Number(price) < 0) {
      tempErrors.price = "Price cannot be less than 0.";
      isValid = false;
    }
    if (!description.trim()) {
      tempErrors.description = "Description is required.";
      isValid = false;
    }
    if (!email.trim()) {
      tempErrors.email = "Email is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Email is invalid.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const formData = { 
        name: name,
        price: Number(price),
        image: image,
        description: description,
        email: email 
      };

      const jsonString = JSON.stringify(formData, null, 2);

      alert(jsonString);

      console.log("Submitted Data successfully:", formData);
    } else {
      console.log("Validation failed");
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {errors.name && <p style={{ color: "red", margin: "4px 0 0 0", fontSize: "14px" }}>{errors.name}</p>}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        {errors.image && <p style={{ color: "red", margin: "4px 0 0 0", fontSize: "14px" }}>{errors.image}</p>}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        {errors.price && <p style={{ color: "red", margin: "4px 0 0 0", fontSize: "14px" }}>{errors.price}</p>}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <p style={{ color: "red", margin: "4px 0 0 0", fontSize: "14px" }}>{errors.description}</p>}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {errors.email && <p style={{ color: "red", margin: "4px 0 0 0", fontSize: "14px" }}>{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;