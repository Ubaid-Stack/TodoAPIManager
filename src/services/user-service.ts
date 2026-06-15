import createHttpService from "./http-service";

const userService = createHttpService("/users");

export interface User {
  id: number;
  name: string;
}

export default userService