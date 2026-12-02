import { CanActivate, ExecutionContext, Injectable, NotFoundException, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export type Role = 'owner' | 'admin' | 'member' | 'billing';
export const Roles = (...roles: Role[]) => SetMetadata('roles', roles);

/** Rank: owner can do what admin can, admin what member can. `billing` is separate. */
const RANK: Record<Role, number> = { member: 1, billing: 1, admin: 2, owner: 3 };

@Injectable()
export class OrgGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly memberships: { find(userId: string, slug: string): Promise<{ organizationId: string; role: Role } | undefined> },
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const membership = await this.memberships.find(request.user.id, request.params.slug);
    // Not a member: answer as if the organization did not exist (no enumeration).
    if (!membership) throw new NotFoundException();

    const required = this.reflector.get<Role[]>('roles', context.getHandler()) ?? ['member'];
    const allowed = required.some((role) =>
      role === 'billing' ? membership.role === 'billing' || membership.role === 'owner' : RANK[membership.role] >= RANK[role],
    );
    if (!allowed) throw new NotFoundException();

    request.org = membership;
    return true;
  }
}
