import { and, eq, sql } from 'drizzle-orm';

import { db } from '..';
import { users } from '../schema';
import { RoleFilterId } from '~/tools/shared/userRoleFilter';

export const getTotalUserCountAsync = async () => {
  return await db
    .select({ count: sql<number>`count(*)` })
    .from(users)
    .then((rows) => rows[0].count);
};

export const roleFilter = (role: RoleFilterId | string | undefined) => {
  if (role === 'owner') {
    return eq(users.isOwner, true);
  }

  if (role === 'admin') {
    return eq(users.isAdmin, true);
  }

  if (role === 'normal') {
    return and(eq(users.isAdmin, false), eq(users.isOwner, false));
  }

  return undefined;
};
