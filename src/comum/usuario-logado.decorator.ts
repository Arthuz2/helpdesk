import { CurrentUser } from '@nestjs/authentication';

export const UsuarioLogado = () => CurrentUser();
