import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => "Hello World from Elysia!")
  .get("/api/users", () => {
    return {
      message: "This is where user data will be returned"
    };
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
