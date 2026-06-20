# Linked List

A simple JavaScript implementation of a singly linked list, built as part of The Odin Project.

## Features

This project includes a `LinkedList` class and a `Node` class.

Implemented linked list methods:

- `append(value)` adds a new node to the end of the list
- `prepend(value)` adds a new node to the beginning of the list
- `size(head)` returns the number of nodes in the list
- `pickHead()` returns the first node
- `tail()` returns the last node
- `at(index)` returns the value at a given index
- `pop()` removes the first node and returns its value
- `contains(value)` checks whether a value exists in the list
- `findIndex(value)` returns the index of a value, or `-1` if not found
- `tostring()` prints the linked list in a readable format

## File Structure

- `index.js` contains the full linked list implementation and example usage

## Example Usage


const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);
list.append(40);

list.tostring();
