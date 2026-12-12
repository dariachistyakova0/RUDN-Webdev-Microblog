import express from 'express';
import usersRouter from './routes/users.routes.ts';
import postsRouter from './routes/posts.routes.ts';
import commentsRouter from './routes/comments.routes.ts';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.ts';

const app = express();
app.use(express.json());

app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use('/comments', commentsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});