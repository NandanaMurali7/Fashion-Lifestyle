import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "./Content.css";

function Content() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const sub = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please fill in your email.");
    } else {
      setError("");
      console.log("email submitted", email);
      alert(`Thank you for following us`);
      setEmail("");
    }
  };
  const learnMoreClick = () => {
    alert(
      "`Learn more about Fashion Lifestyle:\n\nFashion Lifestyle is a prominent company in the fashion industry. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`"
    );
    // `backticks for multiple strings`
  };
  return (
    <div className="logo">
      <div className="cards">
        {/* sx={{ width, color }} */}
        <Card sx={{ Width: 500, m: 2, mt: 10 }}>
          <CardMedia
            component="img"
            alt="fashion"
            height="500"
            image="https://cdn.pixabay.com/photo/2022/06/21/23/11/asian-7276658_960_720.jpg"
          />
          <CardContent>
            <Typography
              gutterBottom
              variant="h5"
              component="div"
              sx={{ color: " #5c26b6;" }}
            >
              FASHION LIFESTYLE
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small" onClick={learnMoreClick}>
              Learn More
            </Button>
          </CardActions>
        </Card>
      </div>
      <div className="form">
        <h2>Follow US now!</h2>
        <p>
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <div className="details">
          <input
            type="email"
            name="mail"
            id="mail"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={sub}>Follow us</button>
          <div> {error && <p style={{ color: "red" }}>{error}</p>}</div>
        </div>
      </div>
    </div>
  );
}

export default Content;
