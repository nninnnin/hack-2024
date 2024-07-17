import { atom } from "recoil";

export const localStorageEffect =
  (key: string) =>
  // @ts-ignore
  ({ setSelf, onSet }) => {
    const isOnServerside = typeof window === "undefined";

    if (isOnServerside) return;

    const savedValue = localStorage.getItem(key);
    if (savedValue != null) {
      setSelf(JSON.parse(savedValue));
    }

    onSet((newValue: unknown, _: unknown, isReset: boolean) => {
      isReset
        ? localStorage.removeItem(key)
        : localStorage.setItem(key, JSON.stringify(newValue));
    });
  };

export const nameState = atom({
  key: "name",
  default: "",
  effects: [localStorageEffect("name")],
});
