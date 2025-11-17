const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Welcome to the Homepage!'));
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
console.log("Testing Jira integration");
console.log("Testing WEB-2 Jira commit");
