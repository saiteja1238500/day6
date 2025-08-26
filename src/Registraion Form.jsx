import { TextField, Button } from "@mui/material";
import { useState } from "react";

function RegistrationForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName) {
      alert("Please fill your full name.");
      return;
    }
    if (!phone) {
      alert("Please fill your phone number.");
      return;
    }
    if (!email) {
      alert("Please fill your email.");
      return;
    }

    alert(
      `Thanks for registering!\nFull Name: ${fullName}\nPhone: ${phone}\nEmail: ${email}`
    );

    // Clear input fields after submit
    setFullName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
          margin="normal"
        />

        <Button type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </form>
    </div>
  );
}
 
export default RegistrationForm;
