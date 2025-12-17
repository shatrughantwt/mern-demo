import express from 'express';
import authRoute from './router/auth-router.js';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import errorMiddleware from './middlewares/error-middleware.js';
import contactRoute from './router/contact-router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
// mount auth routes
app.use('/api/auth', authRoute);
app.use('/api/form', contactRoute)

// global error handler (should come after routes)
app.use(errorMiddleware);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on PORT ${PORT}`);
  });
}).catch(err => {
  console.error("DB connection failed:", err);
});
