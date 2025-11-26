import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { lastValueFrom, Observable } from "rxjs";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  async canActivate(context: ExecutionContext): Promise<boolean> {

    console.log("context", context.switchToHttp().getRequest())
    const result = super.canActivate(context);
    if (result instanceof Observable) {
      return lastValueFrom(result); 
    }
    return result;
  }

  handleRequest<TUser = any>(err: unknown, user: TUser | false): TUser {
    if (err || !user) {
      throw new UnauthorizedException("Invalid or missing token");
    }
    return user;
  }
}



