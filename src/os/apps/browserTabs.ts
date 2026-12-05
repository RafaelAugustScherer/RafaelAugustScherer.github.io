export const HOME = 'home';

export const draftOf = (url: string) => (url === HOME ? '' : url);

export interface Tab {
  id: number;
  history: string[];
  index: number;
  reloadKey: number;
  draft: string;
}

export interface Tabs {
  tabs: Tab[];
  activePosition: number;
  nextId: number;
}

export type TabAction =
  | { type: 'GO'; url: string }
  | { type: 'STEP'; delta: number }
  | { type: 'RELOAD' }
  | { type: 'DRAFT'; draft: string }
  | { type: 'OPEN'; url: string }
  | { type: 'SHOW'; url: string }
  | { type: 'SELECT'; position: number }
  | { type: 'CLOSE'; position: number };

export const currentOf = (tab: Tab) => tab.history[tab.index];

const newTab = (id: number, url: string): Tab => ({ id, history: [url], index: 0, reloadKey: 0, draft: draftOf(url) });

export const startTabs = (url: string): Tabs => ({ tabs: [newTab(0, url)], activePosition: 0, nextId: 1 });

const openTab = (state: Tabs, url: string): Tabs => ({
  tabs: [...state.tabs, newTab(state.nextId, url)],
  activePosition: state.tabs.length,
  nextId: state.nextId + 1,
});

const changeActive = (state: Tabs, change: (tab: Tab) => Tab): Tabs => ({
  ...state,
  tabs: state.tabs.map((tab, position) => (position === state.activePosition ? change(tab) : tab)),
});

export const tabsReducer = (state: Tabs, action: TabAction): Tabs => {
  switch (action.type) {
    case 'GO':
      return changeActive(state, (tab) => ({
        ...tab,
        history: [...tab.history.slice(0, tab.index + 1), action.url],
        index: tab.index + 1,
        draft: draftOf(action.url),
      }));
    case 'STEP':
      return changeActive(state, (tab) => ({
        ...tab,
        index: tab.index + action.delta,
        draft: draftOf(tab.history[tab.index + action.delta]),
      }));
    case 'RELOAD':
      return changeActive(state, (tab) => ({ ...tab, reloadKey: tab.reloadKey + 1 }));
    case 'DRAFT':
      return changeActive(state, (tab) => ({ ...tab, draft: action.draft }));
    case 'OPEN':
      return openTab(state, action.url);
    case 'SHOW': {
      const position = state.tabs.findIndex((tab) => currentOf(tab) === action.url);
      return position < 0 ? openTab(state, action.url) : { ...state, activePosition: position };
    }
    case 'SELECT':
      return { ...state, activePosition: action.position };
    case 'CLOSE': {
      const tabs = state.tabs.filter((_, position) => position !== action.position);
      const shifted = action.position < state.activePosition ? state.activePosition - 1 : state.activePosition;
      return { ...state, tabs, activePosition: Math.min(shifted, tabs.length - 1) };
    }
  }
};
