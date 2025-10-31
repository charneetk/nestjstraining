import { SetMetadata } from "@nestjs/common";

export const jwtConstants = {
  secret: 'a1A2b1B2c1C1',
};

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);