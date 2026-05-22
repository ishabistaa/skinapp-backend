const axios = require("axios");

axios.post("http://localhost:5000/api/auth/register", {
  email: "test@gmail.com",
  password: "123456"
})
.then(res => {
  console.log("SUCCESS:", res.data);
})
.catch(err => {
  console.log("ERROR:", err.response?.data || err.message);
});
