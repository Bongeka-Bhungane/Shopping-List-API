import {Item } from "../types/items";

let items: Item[] = [];

let currentId = 1;

export const getItems = (): Item[] => {
    return items;
};

export const getItemById = (id: number): Item | undefined => {
    const item = items.find((item )=> item.id === id);
    return item;
}

export const addItem = (name: string, quantity: string, status: any): Item => {
    const newItem: Item = {id: currentId++, name, quantity, status};
    items.push(newItem);
    return newItem;
}

export function updateItem(id: number, updates: Partial<Item>) {
  const item = items.find((i) => i.id === id);
  if (!item) return null;
  if (updates.name !== undefined) item.name = updates.name;
  if (updates.quantity !== undefined) item.quantity = updates.quantity;
  if (updates.status !== undefined) item.status = updates.status;
  return item;
}

export function deleteItem(id: number): boolean {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false; // Item not found
  items.splice(index, 1);
  return true;
}