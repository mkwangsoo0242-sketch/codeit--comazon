import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

// users
app.post('/users', async (req, res) => {
  const data = req.body;
  const user = await prisma.user.create({
    data,
  });
  res.status(201).send(user);
});

app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.send(users);
});

app.get('/users/:id', async (req, res) => {
  const id = req.params.id;
  const user = await prisma.user.findUnique({
    where: { id },
  });
  if (user) {
    res.send(user);
  } else {
    res.status(404).send({ message: 'Cannot find given id' });
  }
});

app.patch('/users/:id', async (req, res) => {
  const { id } = req.params;
  // const id = req.params.id
  const data = req.body;
  const user = await prisma.user.update({
    where: { id },
    data,
  });
  res.send(user);
});

app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.delete({
    where: { id },
  });
  res.send(user);
});

app.listen(process.env.PORT || 3000, () => console.log(`Server started`));
