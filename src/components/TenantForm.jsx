import { useState } from "react";

const TenantForm = ({ addTenant }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    addTenant(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter tenant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add Tenant</button>
    </form>
  );
};

export default TenantForm;