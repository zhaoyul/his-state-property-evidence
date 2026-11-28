import { defineStore } from '@portal/platform-api/pinia';
import { reactive } from 'vue';
import type { PageKey } from '../../registration/domain/catalog';
import type { Operation, VisitType } from '../../registration/domain/types';

export function createRegistrationActivity() {
  return {
    loading: false,
    busy: false,
    pending: null as Operation | null,
    retryAvailable: false,
    denied: false,
    optionsReady: false,
  };
}

export function createReceptionSelection() {
  return {
    scheduleId: '',
    segment: 0,
    bookingId: '',
    settlement: '',
    requestedVisit: '' as VisitType | '',
    quoting: false,
  };
}

type RegistrationActivity = ReturnType<typeof createRegistrationActivity>;
export type ReceptionSelection = ReturnType<typeof createReceptionSelection>;

export interface RegistrationWorkspaceState {
  fields: Record<string, unknown>;
  activities: Record<string, { page: PageKey; state: RegistrationActivity }>;
  reception: ReceptionSelection | null;
}

export function createRegistrationWorkspaceState(): RegistrationWorkspaceState {
  return reactive({ fields: {}, activities: {}, reception: null });
}

/** 只保留当前授权工作台的内存状态，页面卸载或工作身份变化时释放。 */
export const useRegistrationWorkspaceStore = defineStore('registration-workspace', () => {
  const workspaces = reactive<Record<string, RegistrationWorkspaceState>>({});

  function open(id: string) {
    const workspace = createRegistrationWorkspaceState();
    workspaces[id] = workspace;
    return workspace;
  }

  function close(id: string) {
    delete workspaces[id];
  }

  return { workspaces, open, close };
});
