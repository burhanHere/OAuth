import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-google-oauth20';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(private readonly configService: ConfigService) {
    const clientID = configService.get<string>('GOOGLE_OAUTH_CLIENT_ID')!;
    const clientSecret = configService.get<string>(
      'GOOGLE_OAUTH_CLIENT_SECRET',
    )!;
    const callbackURL = configService.get<string>(
      'GOOGLE_OAUTH_CALL_BACK_URL',
    )!;

    super({
      clientID,
      clientSecret,
      callbackURL,
      scope: ['email', 'profile'],
    });
  }

  validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    done: Function,
  ) {
    const user = {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      email: profile.emails[0].value,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,      @typescript-eslint/no-unsafe-member-access
      name: profile.displayName,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,      @typescript-eslint/no-unsafe-member-access
      googleId: profile.id,
    };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    done(null, user);
  }
}
