import Fastify from "fastify";
import db from "./prisma.ts";
import z from "zod";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import fastifyStatic from "@fastify/static";
import {
  BadRequest,
  IdSchema,
  NoData,
  noUndefined,
  Token,
  UserSchema,
  type WithId,
} from "./common.ts";
import { hashPass, verify } from "./pass.ts";
import fastifyJwt from "@fastify/jwt";
import path from "node:path";

const fastify = Fastify({
  logger: true,
})
  .withTypeProvider<ZodTypeProvider>()
  .setSerializerCompiler(serializerCompiler)
  .setValidatorCompiler(validatorCompiler);

fastify.register(fastifyJwt, {
  secret: process.env["JWT_KEY"]!,
  sign: { expiresIn: "1h" },
});

fastify.register(fastifyStatic, {
  root: path.join(path.dirname(import.meta.dirname), "static"),
  prefix: "/",
});

fastify.addHook("preHandler", async (req, reply) => {
  if (req.url.startsWith("/api/user")) {
    try {
      await req.jwtVerify();
    } catch (_) {
      reply.code(401).send({ message: "Não autorizado" });
    }
  }
});

// Lógica para usuários

fastify.post(
  "/api/register",
  {
    schema: {
      body: UserSchema,
      response: {
        201: z.string(),
      },
    },
  },
  async ({ body: { name, email, pass } }, reply) => {
    const { id } = await db.user.create({
      data: {
        name,
        email,
        pass: await hashPass(pass),
      },
    });
    reply.status(201).send(id);
  },
);

fastify.post(
  "/api/user/favorite",
  {
    schema: {
      body: IdSchema,
      response: {
        200: z.boolean(), // O pokemon foi se tornou favorito?
      },
    },
  },
  async (request, reply) => {
    const { id } = await request.jwtDecode<WithId>();
    if (
      (await db.favorite.findUnique({
        where: { id: { userId: id, pokemonId: request.body.id } },
      })) === null
    ) {
      await db.favorite.create({
        data: { userId: id, pokemonId: request.body.id },
      });
      reply.status(200).send(true);
    } else {
      await db.favorite.delete({
        where: { id: { userId: id, pokemonId: request.body.id } },
      });
      reply.status(200).send(false);
    }
  },
);

fastify.get(
  "/api/user/isfavorite/:id",
  {
    schema: {
      params: IdSchema,
      response: {
        200: z.boolean(),
      },
    },
  },
  async (request, reply) => {
    const { id } = await request.jwtDecode<WithId>();
    reply.status(200).send(
      (await db.favorite.findUnique({
        where: { id: { userId: id, pokemonId: request.params.id } },
      })) !== null,
    );
  },
);

fastify.get(
  "/api/favorites/:id",
  {
    schema: {
      params: IdSchema,
      response: {
        200: z.array(z.string()),
        404: z.literal("Usuário inexistente"),
      },
    },
  },
  async ({ params: { id } }, reply) => {
    const user = await db.user.findUnique({
      where: { id },
      include: { favorites: { select: { pokemonId: true } } },
    });
    if (user !== null) {
      reply.status(200).send(user.favorites.map((f) => f.pokemonId));
    } else {
      reply.status(404).send("Usuário inexistente");
    }
  },
);

fastify.patch(
  "/api/user",
  { schema: { body: z.deepPartial(UserSchema), response: NoData } },
  async (request, reply) => {
    const { id } = await request.jwtDecode<WithId>();
    await db.user.update({ where: { id }, data: noUndefined(request.body) });
    reply.status(204).send();
  },
);

fastify.delete(
  "/api/user",
  { schema: { response: NoData } },
  async (request, reply) => {
    const { id } = await request.jwtDecode<{ id: string }>();
    await db.user.delete({ where: { id } });
    reply.status(204).send();
  },
);

fastify.post(
  "/api/login",
  {
    schema: {
      body: z.object({ email: z.email(), pass: z.string() }),
      response: { ...Token, ...BadRequest },
    },
  },
  async ({ body: { email, pass } }, reply) => {
    const user = await db.user.findUnique({ where: { email } });
    if (user && (await verify(pass, user.pass))) {
      const token = fastify.jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email,
      });
      reply.status(201).send(token);
    } else {
      reply
        .code(400)
        .send("As informações de login não constam ou estão incorretas.");
    }
  },
);

fastify.listen({ host: "0.0.0.0", port: 3000 }, (err) => {
  if (err) {
    console.error(err.stack);
    process.exit(1);
  }
});
