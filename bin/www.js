const app = require('../app')

const PORT = process.env.PORT || 3000

// app listener
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server can be access in http://localhost:${PORT}`);
})


