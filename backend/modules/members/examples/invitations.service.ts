import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const TTL_DAYS = 7;
const hash = (token: string) => createHash('sha256').update(token).digest('hex');

export function createInvitationToken() {
  const token = randomBytes(32).toString('base64url'); // goes in the email link only
  return {
    token,
    tokenHash: hash(token), // stored
    expiresAt: new Date(Date.now() + TTL_DAYS * 86_400_000),
  };
}

interface Invitation {
  id: string;
  organizationId: string;
  email: string;
  role: string;
  tokenHash: string;
  expiresAt: Date;
  acceptedAt: Date | null;
}

/** Accepting is single use and bound to the invited email. */
export function checkInvitation(invitation: Invitation | undefined, token: string, userEmail: string): Invitation {
  const valid =
    invitation &&
    !invitation.acceptedAt &&
    invitation.expiresAt > new Date() &&
    timingSafeEqual(Buffer.from(invitation.tokenHash), Buffer.from(hash(token))) &&
    invitation.email.toLowerCase() === userEmail.toLowerCase();
  if (!valid) throw new Error('INVITATION_INVALID'); // one message for every failure
  return invitation;
}
