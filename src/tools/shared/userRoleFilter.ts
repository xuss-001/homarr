export const PossibleRoleFilterIds = ['all', 'owner', 'admin', 'normal'] as const;
export type RoleFilterId = typeof PossibleRoleFilterIds[number];
